import { useEffect, useMemo, useState } from "react";
import useFetchDataWithPagination from "@/hooks/useFetchDatawithPagination";
import ExitResponsesPage from "@/pages/hr/ExitResponsesPage";

export default function ExitResponsesContainer() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const url = useMemo(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("search", debouncedSearch);
    const query = params.toString();
    return query ? `/hr/exit_responses?${query}` : "/hr/exit_responses";
  }, [debouncedSearch]);

  const { data, isLoading: loading, isError, totalCount, fetchData } = useFetchDataWithPagination(url);
  const responses = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const error = isError ?? "";

  return (
    <ExitResponsesPage
      responses={responses}
      total={totalCount}
      loading={loading}
      error={error}
      onRetry={fetchData}
      search={search}
      onSearchChange={setSearch}
      selected={selected}
      onSelect={setSelected}
      onClose={() => setSelected(null)}
    />
  );
}
