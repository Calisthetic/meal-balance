import { sql } from 'kysely'
import { createTursoDb } from '../src/db/turso'

/**
 * Vercel Edge function: creates all application tables in the Turso database.
 *
 * Run this endpoint once (POST /api/migrate) to initialise the remote schema.
 * If the schema changes, modify the `TABLES` map and re-run.
 *
 * WARNING: Development helper. In production use a proper migration tool.
 */
export const config = { runtime: 'edge' }

type ColumnDef = { name: string; type: string; constraints?: string }

const TABLES: Record<string, ColumnDef[]> = {
  users: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'name', type: 'varchar(100)', constraints: 'UNIQUE NOT NULL' },
    { name: 'password_hash', type: 'varchar(255)' },
    { name: 'avatar_url', type: 'varchar(255)' },
    { name: 'height', type: 'decimal(5,2)' },
    { name: 'weight', type: 'decimal(5,2)' },
    { name: 'goal', type: 'varchar(20)' },
    { name: 'daily_calories_goal', type: 'decimal(8,2)' },
    { name: 'daily_protein_goal', type: 'decimal(8,2)' },
    { name: 'daily_fat_goal', type: 'decimal(8,2)' },
    { name: 'daily_carbs_goal', type: 'decimal(8,2)' },
    { name: 'created_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  products: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'name', type: 'varchar(200)' },
    { name: 'description', type: 'text' },
    { name: 'price', type: 'decimal(10,2)' },
    { name: 'calories_per_100g', type: 'decimal(8,2)' },
    { name: 'protein_per_100g', type: 'decimal(8,2)' },
    { name: 'fat_per_100g', type: 'decimal(8,2)' },
    { name: 'carbs_per_100g', type: 'decimal(8,2)' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'created_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  user_product_prices: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'product_id', type: 'integer', constraints: 'REFERENCES products(id)' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'price', type: 'decimal(10,2)' },
    { name: 'calories_per_100g', type: 'decimal(8,2)' },
    { name: 'protein_per_100g', type: 'decimal(8,2)' },
    { name: 'fat_per_100g', type: 'decimal(8,2)' },
    { name: 'carbs_per_100g', type: 'decimal(8,2)' },
    { name: 'updated_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  units: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'name', type: 'varchar(50)' },
    { name: 'abbreviation', type: 'varchar(10)' },
    { name: 'type', type: 'varchar(20)' },
  ],
  product_unit_conversions: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'product_id', type: 'integer', constraints: 'REFERENCES products(id)' },
    { name: 'unit_id', type: 'integer', constraints: 'REFERENCES units(id)' },
    { name: 'grams_per_unit', type: 'decimal(10,4)' },
  ],
  recipes: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'title', type: 'varchar(200)' },
    { name: 'description', type: 'text' },
    { name: 'photo_url', type: 'varchar(255)' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'time', type: 'varchar(20)' },
    { name: 'total_weight', type: 'integer' },
    { name: 'total_calories', type: 'decimal(8,2)' },
    { name: 'total_protein', type: 'decimal(8,2)' },
    { name: 'total_fat', type: 'decimal(8,2)' },
    { name: 'total_carbs', type: 'decimal(8,2)' },
    { name: 'created_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
    { name: 'updated_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  recipe_ingredients: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'recipe_id', type: 'integer', constraints: 'REFERENCES recipes(id)' },
    { name: 'product_id', type: 'integer', constraints: 'REFERENCES products(id)' },
    { name: 'unit_id', type: 'integer', constraints: 'REFERENCES units(id)' },
    { name: 'quantity', type: 'decimal(10,2)' },
    { name: 'order', type: 'integer' },
  ],
  recipe_tags: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'name', type: 'varchar(50)', constraints: 'UNIQUE' },
  ],
  tags_of_recipes: [
    { name: 'recipe_id', type: 'integer', constraints: 'NOT NULL' },
    { name: 'recipe_tag_id', type: 'integer', constraints: 'NOT NULL' },
  ],
  comments: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'recipe_id', type: 'integer', constraints: 'REFERENCES recipes(id)' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'parent_id', type: 'integer', constraints: 'REFERENCES comments(id)' },
    { name: 'content', type: 'text' },
    { name: 'created_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
    { name: 'updated_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  likes: [
    { name: 'user_id', type: 'integer', constraints: 'NOT NULL' },
    { name: 'recipe_id', type: 'integer', constraints: 'NOT NULL' },
    { name: 'created_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  favorites: [
    { name: 'user_id', type: 'integer', constraints: 'NOT NULL' },
    { name: 'recipe_id', type: 'integer', constraints: 'NOT NULL' },
    { name: 'created_at', type: 'timestamp', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
  ],
  meal_plan: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'date', type: 'date' },
    { name: 'recipe_id', type: 'integer', constraints: 'REFERENCES recipes(id)' },
    { name: 'product_id', type: 'integer', constraints: 'REFERENCES products(id)' },
    { name: 'count', type: 'decimal(5,2)', constraints: 'DEFAULT 1' },
    { name: 'order', type: 'integer' },
  ],
  shopping_list_recipes: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'recipe_id', type: 'integer', constraints: 'REFERENCES recipes(id)' },
  ],
  kitchen_tools: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'name', type: 'varchar(100)' },
    { name: 'icon_name', type: 'varchar(50)' },
    { name: 'emoji', type: 'varchar(1)' },
  ],
  recipe_tools: [
    { name: 'recipe_id', type: 'integer', constraints: 'NOT NULL' },
    { name: 'tool_id', type: 'integer', constraints: 'NOT NULL' },
  ],
  category_orders: [
    { name: 'id', type: 'integer', constraints: 'PRIMARY KEY AUTOINCREMENT' },
    { name: 'user_id', type: 'integer', constraints: 'REFERENCES users(id)' },
    { name: 'category', type: 'varchar(100)' },
    { name: 'position', type: 'integer' },
  ],
}

export async function POST(_request: Request): Promise<Response> {
  const db = createTursoDb()
  if (!db) {
    return new Response(JSON.stringify({ error: 'Database not configured' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }

  const results: Record<string, string> = {}

  for (const [table, columns] of Object.entries(TABLES)) {
    try {
      const colDefs = columns
        .map((c) => `"${c.name}" ${c.type}${c.constraints ? ' ' + c.constraints : ''}`)
        .join(',\n  ')
      const stmt = `CREATE TABLE IF NOT EXISTS "${table}" (\n  ${colDefs}\n)`
      sql`${stmt}`.execute(db)
      results[table] = 'created'
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      results[table] = `error: ${msg}`
    }
  }

  return new Response(JSON.stringify({ ok: true, results }, null, 2), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}