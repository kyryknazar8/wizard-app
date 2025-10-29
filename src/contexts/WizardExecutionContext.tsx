"use client";

import {
  createContext,
  FC,
  PropsWithChildren,
  useState,
  useEffect,
  useContext,
  Dispatch,
  SetStateAction,
  useMemo,
} from "react";

import { WIZARD_EXECUTION_HISTORY_KEY } from "@/constants/persistentStorageKeys";

interface WizardExecutionHistoryItem {
  wizardId: string;
  completedAt: string;
}

interface CurrentWizard {
  id: string;
  name: string;
  totalSteps: number;
  currentStepIndex: number;
}

interface WizardExecutionContextTypeProps {
  currentWizard: CurrentWizard | null;
  setCurrentWizard: Dispatch<SetStateAction<CurrentWizard | null>>;
  updateCurrentWizardStep: (stepIndex: number) => void;
  startWizard: (p: { id: string; name: string; totalSteps: number }) => void;
  setCurrentStep: (idx: number) => void;
  finishWizard: () => void;
  resetExecution: () => void;
  history: WizardExecutionHistoryItem[];
  setHistory: Dispatch<SetStateAction<WizardExecutionHistoryItem[]>>;
  completedWizardsCount: number;
}

export const WizardExecutionContext =
  createContext<WizardExecutionContextTypeProps | null>(null);

export const WizardExecutionProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const [currentWizard, setCurrentWizard] = useState<CurrentWizard | null>(
    null
  );
  const [history, setHistory] = useState<WizardExecutionHistoryItem[]>([]);

  useEffect(() => {
    const loadHistory = async () => {
      const savedHistory = localStorage.getItem(WIZARD_EXECUTION_HISTORY_KEY);

      if (savedHistory) {
        const parsedHistory = JSON.parse(
          savedHistory
        ) as WizardExecutionHistoryItem[];

        setHistory(parsedHistory);
      }
    };

    loadHistory();
  }, []);

  useEffect(() => {
    localStorage.setItem(WIZARD_EXECUTION_HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const completedWizardsCount = useMemo(
    () => new Set(history.map((h) => h.wizardId)).size,
    [history]
  );

  const updateCurrentWizardStep = (stepIndex: number) => {
    if (currentWizard) {
      setCurrentWizard({
        ...currentWizard,
        currentStepIndex: stepIndex,
      });
    }
  };

  const startWizard = (p: { id: string; name: string; totalSteps: number }) => {
    setCurrentWizard({ ...p, currentStepIndex: 0 });
  };

  const setCurrentStep = (idx: number) => {
    setCurrentWizard((prev) =>
      prev
        ? {
            ...prev,
            currentStepIndex: Math.max(0, Math.min(prev.totalSteps - 1, idx)),
          }
        : prev
    );
  };

  const finishWizard = () => {
    if (!currentWizard) return;
    setHistory((prev) => [
      ...prev,
      { wizardId: currentWizard.id, completedAt: new Date().toISOString() },
    ]);
  };

  const resetExecution = () => setCurrentWizard(null);

  return (
    <WizardExecutionContext.Provider
      value={{
        currentWizard,
        setCurrentWizard,
        updateCurrentWizardStep,
        startWizard,
        setCurrentStep,
        finishWizard,
        resetExecution,
        completedWizardsCount,
        history,
        setHistory,
      }}
    >
      {children}
    </WizardExecutionContext.Provider>
  );
};

export const useWizardExecution = () => {
  const context = useContext(WizardExecutionContext);

  if (!context) {
    throw new Error(
      "useWizardExecution must be used within a WizardExecutionProvider"
    );
  }

  return context;
};
