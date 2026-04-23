import { drizzle, LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./schema";

const connectionString: string = process.env["DB_CONNECTION_STRING"] ?? "file:src/db/local.db";

export type Db = LibSQLDatabase<typeof schema>;

export const db: Db = drizzle(connectionString, { schema });
