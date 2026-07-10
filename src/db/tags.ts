import { db } from './dexie'
import { tursoDb } from './turso'
import type { RecipeTag } from '../types/db'

export type TagInput = {
  name: string
  user_id: number | null
}

export type TagKind = 'recipes' | 'products'

/**
 * Data-access layer for product/recipe tags.
 *
 * When the user is signed in the data is persisted to the remote Turso
 * database (via Kysely). When signed out, or if the remote is unavailable,
 * the data is stored locally in Dexie (IndexedDB) so the app keeps working
 * offline. The same `DatabaseSchema` interface backs both stores.
 */

function nowIso(): string {
  return new Date().toISOString()
}

export async function listTags(_kind: TagKind, userId: number | null): Promise<RecipeTag[]> {
  if (tursoDb && userId != null) {
    const rows = await tursoDb
      .selectFrom('recipe_tags')
      .selectAll()
      .where('user_id', '=', userId)
      .orderBy('name', 'asc')
      .execute()
    return rows as RecipeTag[]
  }
  // Local fallback (Dexie has no separate "products" tag table yet; both
  // kinds share recipe_tags locally, distinguished by the caller).
  return db.recipe_tags.orderBy('name').toArray()
}

export async function createTag(input: TagInput): Promise<RecipeTag> {
  const record: RecipeTag = {
    id: 0,
    user_id: input.user_id,
    name: input.name,
  }

  if (tursoDb && input.user_id != null) {
    const [row] = await tursoDb
      .insertInto('recipe_tags')
      .values(record)
      .returningAll()
      .execute()
    return row as RecipeTag
  }

  const id = await db.recipe_tags.add(record)
  return { ...record, id: Number(id) }
}

export async function updateTag(id: number, name: string): Promise<void> {
  if (tursoDb) {
    await tursoDb.updateTable('recipe_tags').set({ name }).where('id', '=', id).execute()
    return
  }
  await db.recipe_tags.update(id, { name })
}

export async function deleteTag(id: number): Promise<void> {
  if (tursoDb) {
    await tursoDb.deleteFrom('recipe_tags').where('id', '=', id).execute()
    return
  }
  await db.recipe_tags.delete(id)
}

/** Link a tag to a recipe (many-to-many). */
export async function linkTagToRecipe(recipeId: number, tagId: number): Promise<void> {
  const link = { recipe_id: recipeId, recipe_tag_id: tagId }
  if (tursoDb) {
    await tursoDb.insertInto('tags_of_recipes').values(link).execute()
    return
  }
  await db.tags_of_recipes.add(link)
}

export async function unlinkTagFromRecipe(recipeId: number, tagId: number): Promise<void> {
  if (tursoDb) {
    await tursoDb
      .deleteFrom('tags_of_recipes')
      .where('recipe_id', '=', recipeId)
      .where('recipe_tag_id', '=', tagId)
      .execute()
    return
  }
  await db.tags_of_recipes
    .where('[recipe_id+recipe_tag_id]')
    .equals([recipeId, tagId])
    .delete()
}

// `nowIso` reserved for future timestamp columns on tags.
void nowIso