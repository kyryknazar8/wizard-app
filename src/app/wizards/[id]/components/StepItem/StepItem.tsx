import {
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Chip,
} from "@mui/material";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

import { WizardStep } from "@/types/wizard";
import { STEP_META } from "@/utils/stepMeta";

const StepItem = ({
  s,
  idx,
  currentIdx,
  done,
  running,
}: {
  s: WizardStep;
  idx: number;
  currentIdx: number;
  done: boolean;
  running: boolean;
}) => {
  return (
    <ListItem
      key={s.id}
      sx={{
        borderRadius: 1,
        mb: 1,
        boxShadow: done ? 2 : 0,
        bgcolor: done ? "success.light" : "background.paper",
        border: idx === currentIdx ? 2 : 1,
        borderColor: idx === currentIdx ? "primary.main" : "divider",
      }}
      secondaryAction={
        <Stack direction="row" alignItems="center" spacing={1}>
          <Chip
            size="small"
            variant="outlined"
            color={STEP_META[s.kind].color}
            label={STEP_META[s.kind].label}
          />
          {running ? (
            <Chip size="small" color="info" label="Running" />
          ) : done ? (
            <Chip
              size="small"
              color="success"
              label="Done"
              icon={<TaskAltIcon />}
            />
          ) : (
            <Chip
              size="small"
              variant="outlined"
              label="Pending"
              icon={<RadioButtonUncheckedIcon />}
            />
          )}
        </Stack>
      }
    >
      <ListItemIcon>{STEP_META[s.kind].icon}</ListItemIcon>
      <ListItemText
        primary={s.title}
        secondary={s.description}
        primaryTypographyProps={{ fontWeight: 600 }}
      />
    </ListItem>
  );
};

export default StepItem;
