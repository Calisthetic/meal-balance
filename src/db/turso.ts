import { Kysely } from 'kysely'
import { LibsqlDialect } from 'kysely-libsql'
import type { DatabaseSchema } from '../types/db'

const url = import.meta.env.VITE_TURSO_URL as string | undefined
const authToken = import.meta.env.VITE_TURSO_TOKEN as string | undefined

/**
 * Remote Turso (libSQL) database client built with Kysely + kysely-libsql.
 *
 * Returns `null` when the environment variables are not configured (e.g.
 * during local development without a remote connection). The same
 * `DatabaseSchema` type is shared with the local Dexie database, so the
 * data-access layer can target either backend.
 */
export function createTursoDb(): Kysely<DatabaseSchema> | null {
  if (!url || !authToken) return null
  return new Kysely<DatabaseSchema>({
    dialect: new LibsqlDialect({
      url,
      authToken,
    }),
  })
}

export const tursoDb = createTursoDb()