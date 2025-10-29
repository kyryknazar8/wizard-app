import { useEffect, useState } from "react";

const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        setData(null);

        const res = await fetch(url);

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data: T = await res.json();

        setData(data);
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : String(e);
        setError(message || "Failed to load data");
      } finally {
        setIsLoading(false);
      }
    })();
  }, [url]);

  return { data, error, isLoading };
};

export default useFetch;
