import { createTursoDb } from '../../src/db/turso'

/**
 * Vercel Edge function: create a tag (POST) or update/delete by id.
 * No authorization check yet (per requirements).
 */
export const config = { runtime: 'edge' }

export async function POST(request: Request): Promise<Response> {
  const db = createTursoDb()
  if (!db) {
    return new Response(JSON.stringify({ error: 'Database not configured' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }

  const body = (await request.json()) as { name?: string; user_id?: number | null }
  if (!body.name || !body.name.trim()) {
    return new Response(JSON.stringify({ error: 'name is required' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    })
  }

  const [tag] = await db
    .insertInto('recipe_tags')
    .values({ id: 0, name: body.name.trim(), user_id: body.user_id ?? null })
    .returningAll()
    .execute()

  return new Response(JSON.stringify(tag), {
    status: 201,
    headers: { 'content-type': 'application/json' },
  })
}

export async function PUT(request: Request, context: { params: { id: string } }): Promise<Response> {
  const db = createTursoDb()
  if (!db) {
    return new Response(JSON.stringify({ error: 'Database not configured' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }

  const id = Number(context.params.id)
  const body = (await request.json()) as { name?: string }
  if (!body.name || !body.name.trim()) {
    return new Response(JSON.stringify({ error: 'name is required' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    })
  }

  await db.updateTable('recipe_tags').set({ name: body.name.trim() }).where('id', '=', id).execute()

  return new Response(JSON.stringify({ id, name: body.name.trim() }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}

export async function DELETE(_request: Request, context: { params: { id: string } }): Promise<Response> {
  const db = createTursoDb()
  if (!db) {
    return new Response(JSON.stringify({ error: 'Database not configured' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }

  const id = Number(context.params.id)
  await db.deleteFrom('recipe_tags').where('id', '=', id).execute()

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}