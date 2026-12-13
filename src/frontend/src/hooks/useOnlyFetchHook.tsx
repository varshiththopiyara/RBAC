import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import axiosInstance from "@/services/axiosInstance";

const useOnlyFetchHook = (url: string | undefined) => {
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(url));
  const [isError, setIsError] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [data, setData] = useState<any>();
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    if (!url) return;
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setIsError(null);
    setErrorStatus(null);
    try {
      const res = await axiosInstance.get(`${url}`, { signal: controller.signal });
      if (res.status === 200) {
        setData(res.data?.data ?? res.data);
      }
    } catch (error: any) {
      if (axios.isCancel(error) || error?.name === "CanceledError") return;
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;
      setErrorStatus(error?.response?.status ?? null);
      setIsError(errorMessage);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  }, [url]);

  useEffect(() => {
    if (!url) return;
    fetchData();
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [url, fetchData]);

  return {
    isLoading,
    isError,
    errorStatus,
    data,
    setData,
    fetchData,
  };
};

export default useOnlyFetchHook;
