import { Container, Typography } from "@mui/material";

type FetchWrapperProps = {
  isLoading: boolean;
  error: unknown;
  children: React.ReactNode;
  skeleton?: React.ReactNode;
};

const FetchWrapper = ({
  isLoading,
  error,
  children,
  skeleton,
}: FetchWrapperProps) => {
  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        {skeleton || <Typography color="text.secondary">Loading...</Typography>}
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography color="error">Error: {String(error)}</Typography>
      </Container>
    );
  }

  return <>{children}</>;
};

export default FetchWrapper;
