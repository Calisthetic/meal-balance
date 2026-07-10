import { db } from './dexie'
import { tursoDb } from './turso'
import type { CategoryOrder } from '../types/db'

/**
 * Manages the display order of product categories.
 *
 * Persisted to the remote Turso database when signed in, otherwise kept
 * locally in Dexie (IndexedDB). The same `category_orders` table from the
 * shared `DatabaseSchema` is used in both stores.
 */

const DEFAULT_CATEGORIES = [
  'Овощи',
  'Фрукты',
  'Мясо',
  'Рыба',
  'Молочные',
  'Крупы',
  'Напитки',
  'Прочее',
]

export async function getCategoryOrder(userId: number | null): Promise<string[]> {
  if (tursoDb && userId != null) {
    const rows = await tursoDb
      .selectFrom('category_orders')
      .select(['category', 'position'])
      .where('user_id', '=', userId)
      .orderBy('position', 'asc')
      .execute()
    if (rows.length > 0) return rows.map((r) => r.category)
  } else {
    const rows = await db.category_orders
      .where('user_id')
      .equals(userId ?? 0)
      .sortBy('position')
    if (rows.length > 0) return rows.map((r) => r.category)
  }
  return DEFAULT_CATEGORIES
}

export async function setCategoryOrder(
  userId: number | null,
  categories: string[],
): Promise<void> {
  const records: CategoryOrder[] = categories.map((category, index) => ({
    id: 0,
    user_id: userId ?? 0,
    category,
    position: index,
  }))

  if (tursoDb && userId != null) {
    await tursoDb.transaction().execute(async (trx) => {
      await trx.deleteFrom('category_orders').where('user_id', '=', userId).execute()
      for (const rec of records) {
        await trx.insertInto('category_orders').values(rec).execute()
      }
    })
    return
  }

  await db.transaction('rw', db.category_orders, async () => {
    await db.category_orders.where('user_id').equals(userId ?? 0).delete()
    await db.category_orders.bulkAdd(records)
  })
}