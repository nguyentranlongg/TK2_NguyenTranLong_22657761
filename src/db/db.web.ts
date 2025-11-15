// src/db/db.web.ts
import { Habit } from "../types/habit";

// In-memory store cho Web
let habits: Habit[] = [];
let nextId = 1;

// Mock getDb (không dùng thật SQLite)
export async function getDb() {
  return null;
}

// Exec/run mock
export async function execAsync(sql: string, params: any[] = []) {
  // không làm gì, chỉ để giữ API
  return null;
}

export async function runAsync(sql: string, params: any[] = []) {
  // Phân tích params để giả lập insert/update
  if (sql.toLowerCase().startsWith("insert into habits")) {
    const habit: Habit = {
      id: nextId++,
      title: params[0] ?? "",
      description: params[1] ?? null,
      active: params[2] ?? 1,
      done_today: params[3] ?? 0,
      created_at: params[4] ?? Date.now(),
    };
    habits.push(habit);
  } else if (sql.toLowerCase().startsWith("update habits set")) {
    const id = params[params.length - 1];
    const habit = habits.find((h) => h.id === id);
    if (habit) {
      habit.title = params[0] ?? habit.title;
      habit.description = params[1] ?? habit.description;
      habit.active = params[2] ?? habit.active;
      habit.done_today = params[3] ?? habit.done_today;
      habit.created_at = params[4] ?? habit.created_at;
    }
  }
  return null;
}

// Lấy tất cả habits
export async function getAllAsync<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  if (sql.toLowerCase().includes("count(*)")) {
    return [{ cnt: habits.length }] as unknown as T[];
  } else if (sql.toLowerCase().includes("from habits")) {
    const active = params[0];
    return habits.filter((h) => h.active === active) as unknown as T[];
  }
  return [];
}

// Lấy 1 habit
export async function getFirstAsync<T = any>(sql: string, params: any[] = []) {
  const results = await getAllAsync<T>(sql, params);
  return results[0] ?? null;
}
