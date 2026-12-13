import { useAuth } from "@/context/AuthContext";
import useOnlyFetchHook from "@/hooks/useOnlyFetchHook";
import MyResignationsPage from "@/pages/employee/MyResignationsPage";

export default function MyResignationsContainer() {
  const { user } = useAuth();
  const { data, isLoading, isError, errorStatus, fetchData } =
    useOnlyFetchHook("/resignations/my");

  const isEmpty = errorStatus === 404;
  const resignations = isEmpty ? [] : (data?.resignations ?? []);
  const error = isEmpty ? "" : (isError ?? "");

  const hasPending = resignations.some((r) => r.status === "pending");
  const approved = resignations.find(
    (r) => r.status === "approved" && r.finalExitDate,
  );

  return (
    <MyResignationsPage
      firstName={user.name.split(" ")[0]}
      resignations={resignations}
      latest={resignations[0] ?? null}
      loading={isLoading}
      error={error}
      onRetry={fetchData}
      canSubmit={!hasPending}
      approvedResignation={approved}
    />
  );
}
