"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  TextField,
  Typography,
  Pagination,
} from "@mui/material";

import { WizardStatus, Wizard } from "@/types/wizard";
import useFetch from "@/hooks/useFetch";
import { usePagination } from "@/hooks/usePagination";
import FetchWrapper from "@/components/FetchWrapper";
import { WIZARDS_PAGE_SIZE } from "@/constants/pagination";
import { ESortOptions } from "./types";
import WizardsSkeletonList from "@/components/WizardsSkeletonList";
import useDebounce from "@/hooks/useDebounce";
import { useWizardExecution } from "@/contexts/WizardExecutionContext";
import WizardsList from "../components/WizardsList/WizardsList";

export default function WizardsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | WizardStatus>("all");
  const [sortOption, setSortOption] = useState<ESortOptions>(
    ESortOptions.CREATED_AT
  );
  const { data: items, error, isLoading } = useFetch<Wizard[]>("/api/wizards");
  const debouncedQuery = useDebounce(query, 300);
  const { history } = useWizardExecution();
  console.log(items);
  const runsCountById = useMemo(() => {
    const map = new Map<string, number>();
    history.forEach((h) => {
      map.set(h.wizardId, (map.get(h.wizardId) ?? 0) + 1);
    });
    return map;
  }, [history]);

  const handleSortChange = (e: SelectChangeEvent<ESortOptions>) =>
    setSortOption(e.target.value);

  const filtered: Wizard[] = useMemo(() => {
    if (!items) return [];

    const q = debouncedQuery.trim().toLowerCase();

    const filtered = items.filter((w) => {
      const matchesQuery = w.name.toLowerCase().includes(q);
      const matchesStatus = status === "all" || w.status === status;
      return matchesQuery && matchesStatus;
    });

    switch (sortOption) {
      case ESortOptions.CREATED_AT:
        filtered.sort(
          (a, b) =>
            new Date(a.createdAt).valueOf() - new Date(b.createdAt).valueOf()
        );
        break;
      case ESortOptions.NAME:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case ESortOptions.STEPS:
        filtered.sort((a, b) => a.steps.length - b.steps.length);
        break;
    }

    return filtered;
  }, [debouncedQuery, status, items, sortOption]);

  const { page, setPage, totalPages, visible } = usePagination(
    filtered,
    WIZARDS_PAGE_SIZE
  );

  const handleStatusChange = (e: SelectChangeEvent<"all" | WizardStatus>) => {
    setStatus(e.target.value);
    setPage(1);
  };

  return (
    <FetchWrapper
      isLoading={isLoading}
      error={error}
      skeleton={<WizardsSkeletonList />}
    >
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" fontWeight={600} gutterBottom>
              Wizards List
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage interactive wizards: search and filter by status.
            </Typography>
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Search by name"
              placeholder="Start typing the wizard name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              fullWidth
            />
            <FormControl sx={{ minWidth: 180 }}>
              <InputLabel id="status-label">Status</InputLabel>
              <Select
                labelId="status-label"
                label="Status"
                value={status}
                onChange={handleStatusChange}
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="draft">Draft</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 180 }}>
              <InputLabel id="sort-label">Sort By</InputLabel>
              <Select
                labelId="sort-label"
                label="Sort By"
                value={sortOption}
                onChange={handleSortChange}
              >
                <MenuItem value={ESortOptions.CREATED_AT}>Date</MenuItem>
                <MenuItem value={ESortOptions.NAME}>Name</MenuItem>
                <MenuItem value={ESortOptions.STEPS}>Step Count</MenuItem>
              </Select>
            </FormControl>
          </Stack>
          <WizardsList items={visible} runsCountById={runsCountById} />
          {filtered.length > WIZARDS_PAGE_SIZE && (
            <Stack alignItems="center">
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_e, value) => setPage(value)}
                color="primary"
                shape="rounded"
              />
            </Stack>
          )}
        </Stack>
      </Container>
    </FetchWrapper>
  );
}
