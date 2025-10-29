"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { WizardStep } from "@/types/wizard";

type StepState = "pending" | "running" | "done" | "error";

type Props = {
  steps: WizardStep[];
  currentIdx: number;
  updateCurrentIdx: (idx: number) => void;
  stepStates: Record<string, StepState>;
  onExecuteStep: () => Promise<void> | void;
};

export default function ExecutionPanel({
  steps,
  currentIdx,
  updateCurrentIdx,
  stepStates,
  onExecuteStep,
}: Props) {
  const [panelOpen, setPanelOpen] = useState(false);

  const [emailInputs, setEmailInputs] = useState<
    Record<string, { to: string; subject: string; body: string }>
  >({});
  const [aiPrompt, setAiPrompt] = useState<Record<string, string>>({});
  const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});

  const total = steps.length;
  const step = steps[currentIdx];
  const allDone = useMemo(
    () => (total > 0 ? steps.every((s) => stepStates[s.id] === "done") : false),
    [steps, stepStates, total]
  );

  const handleAskAi = async (stepId: string) => {
    if (!aiPrompt[stepId].trim().length) return;

    const prompt = aiPrompt[stepId].trim();

    setAiLoading((prev) => ({ ...prev, [stepId]: true }));

    try {
      const res = await fetch("/api/ai/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) throw new Error("Failed to generate");

      const data = (await res.json()) as { body?: string };

      setEmailInputs((prev) => ({
        ...prev,
        [stepId]: {
          ...(prev[stepId] || { to: "", subject: "", body: "" }),
          body: data.body || "",
        },
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading((prev) => ({ ...prev, [stepId]: false }));
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Typography variant="h6" sx={{ flex: 1 }}>
          Execution
        </Typography>
        <Button
          variant={panelOpen ? "outlined" : "contained"}
          onClick={() => setPanelOpen((v) => !v)}
        >
          {panelOpen ? "Close" : "Execute Wizard"}
        </Button>
      </Stack>
      <Collapse in={panelOpen}>
        <Divider sx={{ my: 1 }} />
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            {total > 0 ? `Step ${currentIdx + 1} of ${total}` : "No steps"}
          </Typography>
          {!step ? (
            <Typography color="text.secondary">No steps defined.</Typography>
          ) : step.kind === "email" ? (
            <Stack spacing={2}>
              <Typography variant="subtitle1">Email step</Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                alignItems={{ xs: "stretch", sm: "center" }}
              >
                <TextField
                  label="Describe email (prompt)"
                  value={aiPrompt[step.id] || ""}
                  onChange={(e) =>
                    setAiPrompt((prev) => ({
                      ...prev,
                      [step.id]: e.target.value,
                    }))
                  }
                  fullWidth
                />
                <Button
                  variant="outlined"
                  onClick={() => handleAskAi(step.id)}
                  disabled={
                    (aiPrompt[step.id] || "").trim().length === 0 ||
                    !!aiLoading[step.id]
                  }
                  sx={{ minWidth: 140 }}
                >
                  {aiLoading[step.id] ? (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CircularProgress size={16} />
                      <span>Generating</span>
                    </Stack>
                  ) : (
                    "Ask AI"
                  )}
                </Button>
              </Stack>
              {(() => {
                const values = emailInputs[step.id] || {
                  to: "",
                  subject: "",
                  body: "",
                };
                return (
                  <>
                    {(["to", "subject"] as const).map((field) => (
                      <TextField
                        key={field}
                        label={field}
                        value={values[field]}
                        onChange={(e) =>
                          setEmailInputs((prev) => ({
                            ...prev,
                            [step.id]: {
                              ...values,
                              [field]: e.target.value,
                            },
                          }))
                        }
                      />
                    ))}
                    <TextField
                      multiline
                      minRows={6}
                      label="body"
                      value={values.body}
                      onChange={(e) =>
                        setEmailInputs((prev) => ({
                          ...prev,
                          [step.id]: {
                            ...values,
                            body: e.target.value,
                          },
                        }))
                      }
                    />
                  </>
                );
              })()}
            </Stack>
          ) : (
            <Box>
              <Typography variant="subtitle1">{step.title}</Typography>
              <Typography color="text.secondary">
                Placeholder UI for {step.kind} step.
              </Typography>
            </Box>
          )}
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              onClick={onExecuteStep}
              disabled={
                total === 0 ||
                (stepStates[steps[currentIdx]?.id] ?? "pending") !== "pending"
              }
            >
              Execute Step
            </Button>
            <Button
              variant="outlined"
              onClick={() => updateCurrentIdx(Math.max(0, currentIdx - 1))}
              disabled={currentIdx === 0}
            >
              Previous Step
            </Button>
            <Button
              variant="outlined"
              onClick={() =>
                updateCurrentIdx(Math.min(total - 1, currentIdx + 1))
              }
              disabled={
                currentIdx === total - 1 ||
                (stepStates[steps[currentIdx]?.id] ?? "pending") !== "done"
              }
            >
              Next Step
            </Button>
          </Stack>
          {allDone && <Chip color="success" label="All steps completed" />}
        </Stack>
      </Collapse>
    </Stack>
  );
}
