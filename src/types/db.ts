/**
 * Database interface for Meal Balance.
 *
 * This interface describes every table of the application. It is shared by:
 *  - the local Dexie database (offline-first storage on the client)
 *  - the remote Turso (libSQL) database accessed through Kysely on Vercel Edge
 *
 * The shape mirrors the DBML schema provided for the project. When switching
 * to a different backend in the future, implement the same interface.
 */

export type Goal = 'maintenance' | 'gain' | 'lose'

export interface User {
  id: number
  name: string
  password_hash: string | null
  avatar_url: string | null
  height: number | null
  weight: number | null
  goal: Goal | null
  daily_calories_goal: number | null
  daily_protein_goal: number | null
  daily_fat_goal: number | null
  daily_carbs_goal: number | null
  created_at: string
}

export interface Product {
  id: number
  name: string
  description: string | null
  price: number
  calories_per_100g: number
  protein_per_100g: number
  fat_per_100g: number
  carbs_per_100g: number
  user_id: number | null
  created_at: string
}

export interface UserProductPrice {
  id: number
  product_id: number
  user_id: number
  price: number
  calories_per_100g: number
  protein_per_100g: number
  fat_per_100g: number
  carbs_per_100g: number
  updated_at: string
}

export type UnitType = 'weight' | 'volume' | 'piece'

export interface Unit {
  id: number
  name: string
  abbreviation: string
  type: UnitType
}

export interface ProductUnitConversion {
  id: number
  product_id: number
  unit_id: number
  grams_per_unit: number
}

export type RecipeDifficulty = 'easy' | 'medium' | 'hard'

export interface Recipe {
  id: number
  title: string
  description: string | null
  photo_url: string | null
  user_id: number | null
  time: RecipeDifficulty | null
  total_weight: number | null
  total_calories: number | null
  total_protein: number | null
  total_fat: number | null
  total_carbs: number | null
  created_at: string
  updated_at: string
}

export interface RecipeIngredient {
  id: number
  recipe_id: number
  product_id: number
  unit_id: number
  quantity: number
  order: number | null
}

export interface RecipeTag {
  id: number
  user_id: number | null
  name: string
}

export interface TagOfRecipe {
  recipe_id: number
  recipe_tag_id: number
}

export interface Comment {
  id: number
  recipe_id: number
  user_id: number
  parent_id: number | null
  content: string
  created_at: string
  updated_at: string
}

export interface Like {
  user_id: number
  recipe_id: number
  created_at: string
}

export interface Favorite {
  user_id: number
  recipe_id: number
  created_at: string
}

export interface MealPlan {
  id: number
  user_id: number
  date: string
  recipe_id: number | null
  product_id: number | null
  count: number
  order: number | null
}

export interface ShoppingListRecipe {
  id: number
  user_id: number
  recipe_id: number
}

export interface KitchenTool {
  id: number
  name: string
  icon_name: string
  emoji: string | null
}

export interface RecipeTool {
  recipe_id: number
  tool_id: number
}

/** Ordering of product categories as displayed in the UI. */
export interface CategoryOrder {
  id: number
  user_id: number
  category: string
  position: number
}

/** The complete database schema. Reused by Dexie and Kysely. */
export interface DatabaseSchema {
  users: User
  products: Product
  user_product_prices: UserProductPrice
  units: Unit
  product_unit_conversions: ProductUnitConversion
  recipes: Recipe
  recipe_ingredients: RecipeIngredient
  recipe_tags: RecipeTag
  tags_of_recipes: TagOfRecipe
  comments: Comment
  likes: Like
  favorites: Favorite
  meal_plan: MealPlan
  shopping_list_recipes: ShoppingListRecipe
  kitchen_tools: KitchenTool
  recipe_tools: RecipeTool
  category_orders: CategoryOrder
}