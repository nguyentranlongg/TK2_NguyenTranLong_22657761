// src/hooks/useHabits.ts
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  initTable,
  createHabit,
  getAllHabits,
  updateHabit,
  softDeleteHabit,
} from "../db/habitQueries";
import { Habit } from "../types/habit";

export default function useHabits() {
  const [raw, setRaw] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getAllHabits(1);
      setRaw(list);
    } catch (e: any) {
      setError(e.message ?? String(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await initTable();
        await load();
      } catch (e: any) {
        setError(e.message ?? String(e));
      }
    })();
  }, [load]);

  const add = async (title: string, description?: string) => {
    await createHabit({
      title,
      description: description ?? null,
      active: 1,
      done_today: 0,
      created_at: Date.now(),
    });
    await load();
  };

  const edit = async (id: number, title: string, description?: string) => {
    const found = raw.find((h) => h.id === id);
    if (!found) return;

    await updateHabit({
      ...found,
      title,
      description: description ?? null,
    });

    await load();
  };

  const remove = async (id: number) => {
    await softDeleteHabit(id);
    await load();
  };

  const toggleDone = async (id: number, current: number) => {
    const found = raw.find((h) => h.id === id);
    if (!found) return;

    await updateHabit({
      ...found,
      done_today: current ? 0 : 1,
    });
    await load();
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return raw;

    const q = search.toLowerCase();
    return raw.filter((x) => x.title.toLowerCase().includes(q));
  }, [raw, search]);

  return {
    habits: filtered,
    rawHabits: raw,
    loading,
    error,
    add,
    edit,
    remove,
    toggleDone,
    load,
    search,
    setSearch,
  };
}
