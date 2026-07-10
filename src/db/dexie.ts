import Dexie, { type Table } from 'dexie'
import type { DatabaseSchema } from '../types/db'

/**
 * Local offline-first copy of the application database, powered by Dexie
 * (IndexedDB). The schema mirrors `DatabaseSchema` so the same interface is
 * used for both the local store and the remote Turso database.
 *
 * In the future the remote backend can be swapped without changing the
 * application's data access code.
 */
export class MealBalanceDB extends Dexie {
  users!: Table<DatabaseSchema['users'], number>
  products!: Table<DatabaseSchema['products'], number>
  user_product_prices!: Table<DatabaseSchema['user_product_prices'], number>
  units!: Table<DatabaseSchema['units'], number>
  product_unit_conversions!: Table<DatabaseSchema['product_unit_conversions'], number>
  recipes!: Table<DatabaseSchema['recipes'], number>
  recipe_ingredients!: Table<DatabaseSchema['recipe_ingredients'], number>
  recipe_tags!: Table<DatabaseSchema['recipe_tags'], number>
  tags_of_recipes!: Table<DatabaseSchema['tags_of_recipes'], number>
  comments!: Table<DatabaseSchema['comments'], number>
  likes!: Table<DatabaseSchema['likes'], number>
  favorites!: Table<DatabaseSchema['favorites'], number>
  meal_plan!: Table<DatabaseSchema['meal_plan'], number>
  shopping_list_recipes!: Table<DatabaseSchema['shopping_list_recipes'], number>
  kitchen_tools!: Table<DatabaseSchema['kitchen_tools'], number>
  recipe_tools!: Table<DatabaseSchema['recipe_tools'], number>
  category_orders!: Table<DatabaseSchema['category_orders'], number>

  constructor() {
    super('meal-balance')
    this.version(1).stores({
      users: 'id, name',
      products: 'id, name, user_id',
      user_product_prices: 'id, product_id, user_id',
      units: 'id, name',
      product_unit_conversions: 'id, product_id, unit_id, [product_id+unit_id]',
      recipes: 'id, user_id, title',
      recipe_ingredients: 'id, recipe_id, product_id, [recipe_id+order]',
      recipe_tags: 'id, user_id, name',
      tags_of_recipes: '[recipe_id+recipe_tag_id], recipe_tag_id',
      comments: 'id, recipe_id, parent_id, [recipe_id+created_at]',
      likes: '[user_id+recipe_id], recipe_id',
      favorites: '[user_id+recipe_id], recipe_id',
      meal_plan: 'id, user_id, date, [user_id+date]',
      shopping_list_recipes: 'id, user_id, recipe_id',
      kitchen_tools: 'id, name',
      recipe_tools: '[recipe_id+tool_id], tool_id',
      category_orders: 'id, user_id, category, position',
    })
  }
}

export const db = new MealBalanceDB()