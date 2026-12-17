import { useAuth } from "@/context/AuthContext";
import { useEmployeeResignations } from "@/context/EmployeeResignationsContext";
import MyResignationsPage from "@/pages/employee/MyResignationsPage";

export default function MyResignationsContainer() {
  const { user } = useAuth();
  const { resignations, loading, error, refetch } = useEmployeeResignations();

  const hasPending = resignations.some((r) => r.status === "pending");
  const approved = resignations.find(
    (r) => r.status === "approved" && r.finalExitDate,
  );

  return (
    <MyResignationsPage
      firstName={user.name.split(" ")[0]}
      resignations={resignations}
      latest={resignations[0] ?? null}
      loading={loading}
      error={error}
      onRetry={refetch}
      canSubmit={!hasPending && !approved}
      approvedResignation={approved}
    />
  );
}
