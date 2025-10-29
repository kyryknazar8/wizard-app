import base from "@/data/wizards.json";
import type { Wizard } from "@/types/wizard";

const extra: Wizard[] = [];

export function getAll(): Wizard[] {
  return [...(base as Wizard[]), ...extra];
}

export function getById(id: string): Wizard | undefined {
  return getAll().find((w) => String(w.id) === String(id));
}

export function add(w: Omit<Wizard, "id" | "createdAt">): Wizard {
  const created: Wizard = {
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    ...w,
  };
  extra.unshift(created);
  return created;
}
