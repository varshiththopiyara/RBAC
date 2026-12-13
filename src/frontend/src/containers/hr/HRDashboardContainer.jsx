import { useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import useOnlyFetchHook from "@/hooks/useOnlyFetchHook";
import HRDashboardPage from "@/pages/hr/HRDashboardPage";

export default function HRDashboardContainer() {
  const { user } = useAuth();
  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
    fetchData: fetchStats,
  } = useOnlyFetchHook("/hr/dashboard/stats");

  const {
    data: resignationsData,
    isLoading: resignationsLoading,
    isError: resignationsError,
    fetchData: fetchResignations,
  } = useOnlyFetchHook("/resignations");

  const pending = useMemo(
    () => (resignationsData?.resignations ?? []).filter((r) => r.status === "pending").slice(0, 5),
    [resignationsData],
  );

  const handleRetry = () => {
    fetchStats();
    fetchResignations();
  };

  return (
    <HRDashboardPage
      firstName={user.name.split(" ")[0]}
      stats={stats ?? null}
      pending={pending}
      loading={statsLoading || resignationsLoading}
      error={statsError || resignationsError || ""}
      onRetry={handleRetry}
    />
  );
}
