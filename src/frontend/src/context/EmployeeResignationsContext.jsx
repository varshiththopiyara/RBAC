import { createContext, useContext, useMemo } from "react";
import useOnlyFetchHook from "@/hooks/useOnlyFetchHook";

const EmployeeResignationsContext = createContext(null);

export function EmployeeResignationsProvider({ children }) {
  const { data, isLoading, isError, errorStatus, fetchData } = useOnlyFetchHook("/resignations/my");

  const isEmpty = errorStatus === 404;
  const resignations = useMemo(() => (isEmpty ? [] : (data?.resignations ?? [])), [isEmpty, data]);
  const error = isEmpty ? "" : (isError ?? "");

  const value = useMemo(
    () => ({
      resignations,
      loading: isLoading,
      error,
      refetch: fetchData,
    }),
    [resignations, isLoading, error, fetchData],
  );

  return <EmployeeResignationsContext.Provider value={value}>{children}</EmployeeResignationsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useEmployeeResignations = () => {
  const ctx = useContext(EmployeeResignationsContext);
  if (!ctx) throw new Error("useEmployeeResignations must be used inside EmployeeResignationsProvider");
  return ctx;
};
