"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { WizardStep } from "@/types/wizard";

export default function useReorder(
  wizardId: string | undefined,
  steps: WizardStep[] | undefined
) {
  const [editOrder, setEditOrder] = useState(false);
  const [orderedSteps, setOrderedSteps] = useState<WizardStep[]>([]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!wizardId || !steps) return;

    const key = `wizard-order:${wizardId}`;

    try {
      const raw = localStorage.getItem(key);
      const saved = raw ? JSON.parse(raw) : [];

      if (saved && Array.isArray(saved)) {
        const byId = new Map(steps.map((s) => [s.id, s] as const));
        const restored: WizardStep[] = [];

        saved.forEach((id) => {
          const st = byId.get(id);
          if (st) restored.push(st);
        });
        steps.forEach((s) => {
          if (!saved.includes(s.id)) restored.push(s);
        });

        queueMicrotask(() => setOrderedSteps(restored));
      } else {
        queueMicrotask(() => setOrderedSteps(steps));
      }
    } catch {
      queueMicrotask(() => setOrderedSteps(steps));
    }
  }, [wizardId, steps]);

  const handleDragStart = useCallback(
    (idx: number) => () => setDragIndex(idx),
    []
  );

  const handleDragOver: React.DragEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      if (!editOrder) return;
      e.preventDefault();
    },
    [editOrder]
  );

  const handleDrop = useCallback(
    (targetIdx: number) => (e: React.DragEvent<HTMLDivElement>) => {
      if (!editOrder) return;
      e.preventDefault();
      if (dragIndex === null || dragIndex === targetIdx) return;
      setOrderedSteps((prev) => {
        const next = [...prev];
        const [moved] = next.splice(dragIndex, 1);
        next.splice(targetIdx, 0, moved);
        return next;
      });
      setDragIndex(null);
    },
    [editOrder, dragIndex]
  );

  const handleDragEnd = useCallback(() => setDragIndex(null), []);

  const saveOrder = useCallback(() => {
    if (!wizardId) return;
    const key = `wizard-order:${wizardId}`;
    localStorage.setItem(key, JSON.stringify(orderedSteps.map((s) => s.id)));
    setEditOrder(false);
  }, [wizardId, orderedSteps]);

  return useMemo(
    () => ({
      orderedSteps,
      setOrderedSteps,
      editOrder,
      setEditOrder,
      handleDragStart,
      handleDragOver,
      handleDrop,
      handleDragEnd,
      saveOrder,
    }),
    [
      orderedSteps,
      editOrder,
      handleDragStart,
      handleDragOver,
      handleDrop,
      handleDragEnd,
      saveOrder,
    ]
  );
}
