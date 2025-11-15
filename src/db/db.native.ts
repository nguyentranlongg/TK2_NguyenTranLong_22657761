// src/db/db.native.ts
import { openDatabaseAsync, SQLiteDatabase } from "expo-sqlite";

let db: SQLiteDatabase | null = null;

export async function getDb() {
  if (!db) {
    db = await openDatabaseAsync("habittracker.db");
  }
  return db;
}

export async function execAsync(sql: string, params: any[] = []) {
  const database = await getDb();
  return database.execAsync(sql, params);
}

export async function runAsync(sql: string, params: any[] = []) {
  const database = await getDb();
  return database.runAsync(sql, params);
}

export async function getAllAsync<T = any>(sql: string, params: any[] = []) {
  const database = await getDb();
  return database.getAllAsync<T>(sql, params);
}

export async function getFirstAsync<T = any>(sql: string, params: any[] = []) {
  const database = await getDb();
  const arr = await database.getAllAsync<T>(sql, params);
  return arr[0] ?? null;
}
