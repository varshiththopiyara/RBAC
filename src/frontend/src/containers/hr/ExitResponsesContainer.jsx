import { useCallback, useEffect, useMemo, useState } from "react";
import ExitResponsesPage from "@/pages/hr/ExitResponsesPage";

export default function ExitResponsesContainer() {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      // TODO: integrate GET /api/admin/exit_responses with pagination
      setResponses([]);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to load exit responses");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return responses;
    return responses.filter((r) =>
      [r.employeeId?.name, r.employeeId?.email].some((v) => v?.toLowerCase().includes(term)),
    );
  }, [responses, search]);

  return (
    <ExitResponsesPage
      responses={filtered}
      total={responses.length}
      loading={loading}
      error={error}
      onRetry={load}
      search={search}
      onSearchChange={setSearch}
      selected={selected}
      onSelect={setSelected}
      onClose={() => setSelected(null)}
    />
  );
}
