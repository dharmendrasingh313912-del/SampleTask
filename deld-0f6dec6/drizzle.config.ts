import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const connectionString: string = process.env["DB_CONNECTION_STRING"] ?? "file:src/db/local.db";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "sqlite",
  dbCredentials: {
    url: connectionString!
  }
});
