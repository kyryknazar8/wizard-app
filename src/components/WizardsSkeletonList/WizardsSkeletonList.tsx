import { CardContent, Card, Skeleton, Stack, Grid } from "@mui/material";

interface WizardsSkeletonListProps {
  pageSize?: number;
}

const WizardsSkeletonList = ({ pageSize = 9 }: WizardsSkeletonListProps) => {
  return (
    <Grid container spacing={2}>
      {Array.from({ length: pageSize }).map((_, i) => (
        <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card variant="outlined">
            <CardContent>
              <Stack spacing={1.5}>
                <Skeleton variant="text" width="80%" height={28} />
                <Skeleton variant="text" width="60%" />
                <Stack direction="row" spacing={2}>
                  <Skeleton variant="text" width={80} />
                  <Skeleton variant="text" width={120} />
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default WizardsSkeletonList;
