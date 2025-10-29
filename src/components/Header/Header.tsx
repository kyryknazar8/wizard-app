"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  Chip,
  Stack,
  IconButton,
  Link,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import Add from "@mui/icons-material/Add";

import { useWizardExecution } from "@/contexts/WizardExecutionContext";
import { useThemeMode } from "@/contexts/ThemeContext";

export default function Header() {
  const { currentWizard, completedWizardsCount } = useWizardExecution();
  const { mode, toggle } = useThemeMode();

  return (
    <AppBar position="sticky" color="default" elevation={0}>
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ flex: 1 }}>
          Wizard App
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Chip color="primary" label={`Completed: ${completedWizardsCount}`} />
          {currentWizard && (
            <Chip
              variant="outlined"
              label={`Current wizard: ${currentWizard.name} ${
                currentWizard.currentStepIndex + 1
              }/${currentWizard.totalSteps}`}
            />
          )}
          <IconButton
            onClick={toggle}
            color="inherit"
            aria-label="toggle theme"
          >
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Link href="/wizards/new">
            <IconButton color="inherit">
              <Add />
            </IconButton>
          </Link>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
