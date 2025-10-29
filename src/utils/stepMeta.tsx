"use client";
import EmailIcon from "@mui/icons-material/Email";
import ScheduleIcon from "@mui/icons-material/Schedule";
import HttpIcon from "@mui/icons-material/Http";
import WebhookIcon from "@mui/icons-material/Webhook";
import DescriptionIcon from "@mui/icons-material/Description";
import BuildIcon from "@mui/icons-material/Build";

import { WizardStepKind } from "@/types/wizard";

type ChipColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "error";

export const STEP_META: Record<
  WizardStepKind,
  { icon: React.ReactNode; label: string; color: ChipColor }
> = {
  email: { icon: <EmailIcon />, label: "Email", color: "secondary" },
  schedule: { icon: <ScheduleIcon />, label: "Meeting", color: "info" },
  api: { icon: <HttpIcon />, label: "API", color: "warning" },
  webhook: { icon: <WebhookIcon />, label: "Webhook", color: "warning" },
  form: { icon: <DescriptionIcon />, label: "Form", color: "primary" },
  custom: { icon: <BuildIcon />, label: "Custom", color: "default" },
};
