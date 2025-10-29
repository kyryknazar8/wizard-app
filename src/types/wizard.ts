export enum WizardStatus {
  ACTIVE = "active",
  DRAFT = "draft",
}

export type WizardStepKind =
  | "email"
  | "schedule"
  | "api"
  | "form"
  | "webhook"
  | "custom";

export interface WizardStep {
  id: string;
  title: string;
  kind: WizardStepKind;
  description?: string;
}

export interface Wizard {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  status: WizardStatus;
  createdAt: string;
  steps: WizardStep[];
}

export interface WizardFormData {
  name: string;
  description: string;
  shortDescription: string;
  status: WizardStatus;
}
