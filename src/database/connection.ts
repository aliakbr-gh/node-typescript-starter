import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { env } from "../config/env";

const databaseDirectory = path.dirname(env.DATABASE_PATH);

if (databaseDirectory && databaseDirectory !== ".") {
  fs.mkdirSync(databaseDirectory, { recursive: true });
}

export const db = new Database(env.DATABASE_PATH);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

export const closeDatabase = () => {
  db.close();
};
