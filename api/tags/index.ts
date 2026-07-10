import { createTursoDb } from '../../src/db/turso'

/**
 * Vercel Edge function: list all tags.
 * No authorization check yet (per requirements).
 */
export const config = { runtime: 'edge' }

export default async function handler(_request: Request): Promise<Response> {
  const db = createTursoDb()
  if (!db) {
    return new Response(JSON.stringify({ error: 'Database not configured' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }

  const tags = await db.selectFrom('recipe_tags').selectAll().orderBy('name', 'asc').execute()

  return new Response(JSON.stringify(tags), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}