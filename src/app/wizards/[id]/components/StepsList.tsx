"use client";

import { List, Button, Stack } from "@mui/material";
import type { WizardStep } from "@/types/wizard";
import StepItem from "./StepItem";

type StepState = "pending" | "running" | "done" | "error";

type Props = {
  steps: WizardStep[];
  currentIdx: number;
  stepStates: Record<string, StepState>;
  editOrder: boolean;
  setEditOrder: (v: boolean) => void;
  handleDragStart: (idx: number) => () => void;
  handleDragOver: React.DragEventHandler<HTMLDivElement>;
  handleDrop: (idx: number) => (e: React.DragEvent<HTMLDivElement>) => void;
  handleDragEnd: () => void;
  saveOrder: () => void;
};

export default function StepsList({
  steps,
  currentIdx,
  stepStates,
  editOrder,
  setEditOrder,
  handleDragStart,
  handleDragOver,
  handleDrop,
  handleDragEnd,
  saveOrder,
}: Props) {
  return (
    <>
      <List>
        {steps.map((s, idx) => {
          const state = stepStates[s.id] ?? "pending";
          const done = state === "done";
          const running = state === "running";
          return (
            <div
              key={s.id}
              draggable={editOrder}
              onDragStart={handleDragStart(idx)}
              onDragOver={handleDragOver}
              onDrop={handleDrop(idx)}
              onDragEnd={handleDragEnd}
              style={{ cursor: editOrder ? "grab" : "default" }}
            >
              <StepItem
                s={s}
                idx={idx}
                currentIdx={currentIdx}
                done={done}
                running={running}
              />
            </div>
          );
        })}
      </List>
      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
        {!editOrder ? (
          <Button variant="outlined" onClick={() => setEditOrder(true)}>
            Edit order
          </Button>
        ) : (
          <>
            <Button variant="contained" onClick={saveOrder}>
              Save order
            </Button>
            <Button variant="text" onClick={() => setEditOrder(false)}>
              Cancel
            </Button>
          </>
        )}
      </Stack>
    </>
  );
}
