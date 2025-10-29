"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  IconButton,
  SelectChangeEvent,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

import type { Wizard, WizardFormData, WizardStep } from "@/types/wizard";
import { WizardStatus } from "@/types/wizard";

type DraftStep = Pick<WizardStep, "title" | "kind" | "description">;

export default function NewWizardPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<WizardFormData>({
    name: "",
    shortDescription: "",
    description: "",
    status: WizardStatus.ACTIVE,
  });
  const [steps, setSteps] = useState<DraftStep[]>([
    { title: "", kind: "email", description: "" },
  ]);
  const [submitting, setSubmitting] = useState(false);

  const addStep = () =>
    setSteps((s) => [...s, { title: "", kind: "email", description: "" }]);
  const removeStep = (idx: number) =>
    setSteps((s) => s.filter((_, i) => i !== idx));
  const updateStep = (idx: number, patch: Partial<DraftStep>) =>
    setSteps((s) => s.map((it, i) => (i === idx ? { ...it, ...patch } : it)));

  const handleChange =
    (field: string) =>
    (
      e:
        | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
        | SelectChangeEvent<WizardStatus>
    ) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async () => {
    const { name, shortDescription, description, status } = formData;

    if (!name.trim()) return;

    setSubmitting(true);

    const payload: Omit<Wizard, "id" | "createdAt"> = {
      name,
      shortDescription,
      description,
      status,
      steps: steps
        .filter((s) => s.title.trim())
        .map((s, i) => ({
          id: `step-${i + 1}`,
          title: s.title.trim(),
          kind: s.kind,
          description: s.description?.trim(),
        })),
    };

    try {
      const res = await fetch("/api/wizards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      router.push("/wizards");
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Typography variant="h4">Create Wizard</Typography>

        <Card variant="outlined">
          <CardContent>
            <Stack spacing={2}>
              <TextField
                label="Name"
                value={formData.name}
                onChange={handleChange("name")}
                required
              />
              <TextField
                label="Short description"
                value={formData.shortDescription}
                onChange={handleChange("shortDescription")}
              />
              <TextField
                label="Description"
                value={formData.description}
                onChange={handleChange("description")}
                multiline
                minRows={3}
              />
              <FormControl sx={{ width: 200 }}>
                <InputLabel id="status">Status</InputLabel>
                <Select
                  labelId="status"
                  label="Status"
                  value={formData.status}
                  onChange={handleChange("status")}
                >
                  <MenuItem value={WizardStatus.ACTIVE}>Active</MenuItem>
                  <MenuItem value={WizardStatus.DRAFT}>Draft</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Stack spacing={2}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography variant="h6">Steps</Typography>
                <Button
                  startIcon={<AddIcon />}
                  onClick={addStep}
                  variant="outlined"
                >
                  Add step
                </Button>
              </Stack>

              {steps.map((s, idx) => (
                <Card key={idx} variant="outlined">
                  <CardContent>
                    <Stack spacing={1.5}>
                      <Stack direction="row" spacing={2}>
                        <FormControl sx={{ minWidth: 160 }}>
                          <InputLabel id={`kind-${idx}`}>Type</InputLabel>
                          <Select
                            labelId={`kind-${idx}`}
                            label="Type"
                            value={s.kind}
                            onChange={(e) =>
                              updateStep(idx, {
                                kind: e.target.value as DraftStep["kind"],
                              })
                            }
                          >
                            <MenuItem value="email">Email</MenuItem>
                            <MenuItem value="schedule">Meeting</MenuItem>
                            <MenuItem value="api">API</MenuItem>
                            <MenuItem value="webhook">Webhook</MenuItem>
                            <MenuItem value="form">Form</MenuItem>
                            <MenuItem value="custom">Custom</MenuItem>
                          </Select>
                        </FormControl>
                        <Box flex={1}>
                          <TextField
                            label="Title"
                            fullWidth
                            value={s.title}
                            onChange={(e) =>
                              updateStep(idx, { title: e.target.value })
                            }
                          />
                        </Box>
                        <IconButton
                          aria-label="remove"
                          onClick={() => removeStep(idx)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Stack>
                      <TextField
                        label="Description"
                        value={s.description}
                        onChange={(e) =>
                          updateStep(idx, { description: e.target.value })
                        }
                        multiline
                        minRows={2}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Stack direction="row" spacing={2}>
          <Button variant="outlined" onClick={() => history.back()}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitting || !formData.name.trim()}
          >
            Create
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}
