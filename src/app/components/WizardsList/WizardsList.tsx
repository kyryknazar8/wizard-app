import { Wizard } from "@/types/wizard";
import {
  Card,
  CardActionArea,
  Grid,
  Link,
  Stack,
  Typography,
  Chip,
  CardContent,
} from "@mui/material";
import { formatDate } from "@/utils/formatDate";
import { WizardStatus } from "@/types/wizard";

interface WizardsListProps {
  items: Wizard[];
  runsCountById: Map<string, number>;
}

const WizardsList: React.FC<WizardsListProps> = ({
  items,
  runsCountById,
}) => {
  return (
    <Grid container spacing={2}>
      {items.map((w) => (
        <Grid key={w.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <CardActionArea component={Link} href={`/wizards/${w.id}`}>
            <Card variant="outlined">
              <CardContent>
                <Stack spacing={1.5}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="h6" component="h3" sx={{ flex: 1 }}>
                      {w.name}
                    </Typography>
                    <Chip
                      size="small"
                      label={
                        w.status === WizardStatus.ACTIVE ? "Active" : "Draft"
                      }
                      color={
                        w.status === WizardStatus.ACTIVE ? "success" : "default"
                      }
                      variant={
                        w.status === WizardStatus.ACTIVE ? "filled" : "outlined"
                      }
                    />
                    <Chip
                      size="small"
                      variant="outlined"
                      label={`Runs: ${runsCountById.get(w.id) ?? 0}`}
                    />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {w.shortDescription || w.description}
                  </Typography>

                  <Stack direction="row" spacing={2} color="text.secondary">
                    <Typography variant="body2">
                      Steps: {w.steps.length}
                    </Typography>
                    <Typography variant="body2">
                      Created: {formatDate(w.createdAt)}
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </CardActionArea>
        </Grid>
      ))}
    </Grid>
  );
};

export default WizardsList;
