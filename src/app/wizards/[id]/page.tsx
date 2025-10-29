"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
  Chip,
} from "@mui/material";

import { Wizard, WizardStatus } from "@/types/wizard";
import StepsList from "./components/StepsList";
import ExecutionPanel from "./components/ExecutionPanel";
import useFetch from "@/hooks/useFetch";
import { useWizardExecution } from "@/contexts/WizardExecutionContext";
import FetchWrapper from "@/components/FetchWrapper";
import WizardSkeleton from "@/components/WizardSkeleton";
import useReorder from "@/hooks/useReorder";

type StepState = "pending" | "running" | "done" | "error";

const WizardDetailsPage = () => {
  const params = useParams<{ id: string }>();
  const {
    setCurrentWizard,
    updateCurrentWizardStep,
    currentWizard,
    finishWizard,
  } = useWizardExecution();

  const currentIdx = currentWizard?.currentStepIndex ?? 0;
  const {
    data: wizard,
    error,
    isLoading,
  } = useFetch<Wizard>(`/api/wizards/${params.id}`);
  const [stepStates, setStepStates] = useState<Record<string, StepState>>(
    () => {
      const init: Record<string, StepState> = {};
      wizard?.steps.forEach((s) => {
        init[s.id] = "pending";
      });
      return init;
    }
  );
  // panel state moved into ExecutionPanel
  const {
    orderedSteps,
    editOrder,
    setEditOrder,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    saveOrder,
  } = useReorder(wizard?.id, wizard?.steps);

  // execution panel state (UI) is encapsulated inside ExecutionPanel

  const allDone = useMemo(() => {
    const src = orderedSteps.length ? orderedSteps : wizard?.steps ?? [];
    return src.every((s) => stepStates[s.id] === "done");
  }, [orderedSteps, wizard?.steps, stepStates]);

  useEffect(() => {
    if (!wizard) return;

    setCurrentWizard({
      id: wizard.id,
      name: wizard.name,
      totalSteps: wizard.steps.length,
      currentStepIndex: 0,
    });
  }, [setCurrentWizard, wizard]);

  useEffect(() => {
    if (allDone && wizard) {
      finishWizard();
      setCurrentWizard(null);
    }
  }, [allDone, wizard, finishWizard, setCurrentWizard]);

  const handleExecuteStep = async () => {
    const src = orderedSteps.length ? orderedSteps : wizard?.steps ?? [];
    const step = src[currentIdx];

    if (!step) return;

    setStepStates((prev) => ({ ...prev, [step.id]: "running" }));
    await new Promise((res) => setTimeout(res, 1000));
    setStepStates((prev) => ({ ...prev, [step.id]: "done" }));
  };

  return (
    <FetchWrapper
      isLoading={isLoading}
      error={error}
      skeleton={<WizardSkeleton />}
    >
      {wizard && (
        <Container maxWidth="md" sx={{ py: 6 }}>
          <Stack spacing={3}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Typography variant="h4" sx={{ flex: 1 }}>
                {wizard.name}
              </Typography>
              <Chip
                label={
                  wizard.status === WizardStatus.ACTIVE ? "Active" : "Draft"
                }
                color={
                  wizard.status === WizardStatus.ACTIVE ? "success" : "default"
                }
                variant={
                  wizard.status === WizardStatus.ACTIVE ? "filled" : "outlined"
                }
              />
            </Stack>
            <Typography color="text.secondary">{wizard.description}</Typography>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Steps
                </Typography>
                <StepsList
                  steps={orderedSteps.length ? orderedSteps : wizard.steps}
                  currentIdx={currentIdx}
                  stepStates={stepStates}
                  editOrder={editOrder}
                  setEditOrder={setEditOrder}
                  handleDragStart={handleDragStart}
                  handleDragOver={handleDragOver}
                  handleDrop={handleDrop}
                  handleDragEnd={handleDragEnd}
                  saveOrder={saveOrder}
                />
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent>
                <ExecutionPanel
                  steps={orderedSteps.length ? orderedSteps : wizard.steps}
                  currentIdx={currentIdx}
                  updateCurrentIdx={updateCurrentWizardStep}
                  stepStates={stepStates}
                  onExecuteStep={handleExecuteStep}
                />
              </CardContent>
            </Card>
            <Box>
              <Button component={Link} href="/wizards" variant="outlined">
                Back to list
              </Button>
            </Box>
          </Stack>
        </Container>
      )}
    </FetchWrapper>
  );
};

export default WizardDetailsPage;
