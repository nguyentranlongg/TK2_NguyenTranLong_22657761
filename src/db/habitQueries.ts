// src/db/habitQueries.ts
import { execAsync, getAllAsync, getFirstAsync, runAsync } from  "./db";
import { Habit } from "../types/habit";

// Tạo bảng + seed
export const initTable = async () => {
  await execAsync(`
    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      active INTEGER DEFAULT 1,
      done_today INTEGER DEFAULT 0,
      created_at INTEGER
    );
  `);

  const rows = await getAllAsync<{ cnt: number }>(
    `SELECT COUNT(*) as cnt FROM habits;`
  );

  if ((rows[0]?.cnt ?? 0) === 0) {
    const now = Date.now();
    await runAsync(
      `INSERT INTO habits (title, description, active, done_today, created_at)
       VALUES (?, ?, 1, 0, ?)`,
      ["Uống 2 lít nước", "Uống đủ nước mỗi ngày", now]
    );
    await runAsync(
      `INSERT INTO habits (title, description, active, done_today, created_at)
       VALUES (?, ?, 1, 0, ?)`,
      ["Đi bộ 15 phút", "Đi bộ nhẹ mỗi ngày", now]
    );
  }
};

// CREATE
export const createHabit = async (h: Habit) => {
  await runAsync(
    `INSERT INTO habits (title, description, active, done_today, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    [
      h.title,
      h.description ?? null,
      h.active ?? 1,
      h.done_today ?? 0,
      h.created_at ?? Date.now(),
    ]
  );
};

// READ ALL
export const getAllHabits = async (active = 1) => {
  return getAllAsync<Habit>(
    `SELECT * FROM habits WHERE active = ? ORDER BY created_at DESC`,
    [active]
  );
};

// READ BY ID
export const getHabitById = async (id: number) => {
  return getFirstAsync<Habit>(`SELECT * FROM habits WHERE id = ?`, [id]);
};

// UPDATE
export const updateHabit = async (h: Habit) => {
  if (!h.id) throw new Error("ID missing");

  await runAsync(
    `UPDATE habits
     SET title = ?, description = ?, active = ?, done_today = ?, created_at = ?
     WHERE id = ?`,
    [
      h.title,
      h.description ?? null,
      h.active,
      h.done_today,
      h.created_at,
      h.id,
    ]
  );
};

// SOFT DELETE
export const softDeleteHabit = async (id: number) => {
  await runAsync(`UPDATE habits SET active = 0 WHERE id = ?`, [id]);
};

// RESTORE
export const restoreHabit = async (id: number) => {
  await runAsync(`UPDATE habits SET active = 1 WHERE id = ?`, [id]);
};
