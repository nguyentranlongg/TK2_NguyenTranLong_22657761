// src/types/habit.ts
export type Habit = {
    id?: number; // optional for inserts
    title: string;
    description?: string | null;
    active: number;      // 1 = active, 0 = deleted/archived
    done_today: number;  // 1 = done, 0 = not
    created_at: number;  // timestamp ms
  };
  