import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axiosInstance from "@/services/axiosInstance";

const useFetchDataWithPagination = (url?: string) => {
  const [searchParams] = useSearchParams();

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState<string | null>(null);
  const [data, setData] = useState<any>([]);
  const [rawResponse, setRawResponse] = useState<any>(null);
  const [totalCount, setTotalCount] = useState<number>(0);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  });
  const requestIdRef = useRef(0);
  const fetchData = async () => {
    if (!url) return;
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    setIsError(null);

    try {
      // Split the incoming url into its base path and any existing query string
      // (e.g. "/project?assignedPM=2" -> base "/project", existing "assignedPM=2")
      const [basePath, existingQuery] = url.split("?");

      const params = new URLSearchParams(existingQuery || "");

      // Merge in filters from the browser's searchParams (client, employee, status, search)
      searchParams.forEach((value, key) => {
        params.set(key, value);
      });

      params.set("page", String(pagination.currentPage));
      params.set("limit", String(pagination.itemsPerPage));

      const res = await axiosInstance.get(`${basePath}?${params.toString()}`);
      if (requestId !== requestIdRef.current) return;

      if (res.status === 200) {
        setRawResponse(res.data);
        setData(res.data.data ?? res.data.resignations ?? []);

        const pg = res.data.pagination ?? res.data.Pagination;
        if (pg) {
          const total = pg.totalCount ?? pg.totalRecords ?? 0;
          setTotalCount(total);
          setPagination((prev) => ({
            ...prev,
            currentPage: pg.currentPage ?? prev.currentPage,
            totalPages: pg.totalPages ?? prev.totalPages,
            totalItems: total,
          }));
        }
      }
    } catch (error: any) {
      setIsError(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message,
      );
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 Refetch on page / limit / ANY filter change
  useEffect(() => {
    fetchData();
  }, [
    url,
    pagination.currentPage,
    pagination.itemsPerPage,
    searchParams.toString(), // 👈 KEY PART
  ]);

  // 🔹 Reset page when filters change
  useEffect(() => {
    setPagination((prev) =>
      prev.currentPage === 1 ? prev : { ...prev, currentPage: 1 },
    );
  }, [url, searchParams.toString()]);

  const handleItemsPerPageChange = (newSize: number) => {
    setPagination((prev) => ({
      ...prev,
      itemsPerPage: newSize,
      currentPage: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({
      ...prev,
      currentPage: page,
    }));
  };

  return {
    isLoading,
    isError,
    data,
    rawResponse,
    pagination,
    totalCount,
    setPagination,
    setData,
    fetchData,
    handleItemsPerPageChange,
    handlePageChange,
  };
};

export default useFetchDataWithPagination;
