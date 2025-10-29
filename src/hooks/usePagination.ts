import { useMemo, useState } from "react";

export const usePagination = <T>(items: T[], pageSize: number) => {
  const [page, setPage] = useState(1);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / pageSize)),
    [items.length, pageSize]
  );
  const startIdx = useMemo(() => (page - 1) * pageSize, [page, pageSize]);
  const visible = useMemo(
    () => items.slice(startIdx, startIdx + pageSize),
    [items, startIdx, pageSize]
  );

  return { page, setPage, totalPages, visible };
};
