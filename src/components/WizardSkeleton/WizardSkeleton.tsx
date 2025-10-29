import { Container, Stack, Skeleton, Card, CardContent } from "@mui/material";

const WizardSkeleton = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Skeleton variant="text" width="50%" height={40} />
        <Skeleton variant="text" width="100%" />
        <Card variant="outlined">
          <CardContent>
            <Skeleton variant="text" width={120} />
            <Stack spacing={1} sx={{ mt: 1 }}>
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} variant="rounded" height={56} />
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
};

export default WizardSkeleton;
