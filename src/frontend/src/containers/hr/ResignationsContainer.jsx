import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";
import useFetchDataWithPagination from "@/hooks/useFetchDatawithPagination";
import { tomorrowISO } from "@/lib/format";
import ResignationsPage from "@/pages/hr/ResignationsPage";

const EMPTY_REVIEW = { status: "approved", finalExitDate: "", reviewRemarks: "" };
const EMPTY_COUNTS = { all: 0, pending: 0, approved: 0, rejected: 0 };

// Shared by HR (/hr/resignations) and Admin (/admin/resignations): both may list and review
export default function ResignationsContainer() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const url = useMemo(() => {
    const params = new URLSearchParams();
    params.set("status", statusFilter);
    if (debouncedSearch) params.set("search", debouncedSearch);
    return `/resignations?${params.toString()}`;
  }, [statusFilter, debouncedSearch]);

  const { data, rawResponse, isLoading: loading, isError, fetchData } = useFetchDataWithPagination(url);
  const resignations = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const error = isError ?? "";

  const [selected, setSelected] = useState(null);
  const [dialogMode, setDialogMode] = useState(null); // "view" | "review" | null
  const [review, setReview] = useState(EMPTY_REVIEW);
  const [reviewError, setReviewError] = useState("");
  const [reviewing, setReviewing] = useState(false);

  const counts = useMemo(
    () => ({ ...EMPTY_COUNTS, ...(rawResponse?.statuscounts ?? {}) }),
    [rawResponse],
  );

  const openView = (resignation) => {
    setSelected(resignation);
    setDialogMode("view");
  };

  const openReview = (resignation) => {
    setSelected(resignation);
    setReview({ ...EMPTY_REVIEW, finalExitDate: resignation.proposedExitDate?.slice(0, 10) ?? "" });
    setReviewError("");
    setDialogMode("review");
  };

  const closeDialog = () => {
    setDialogMode(null);
    setSelected(null);
  };

  const handleReviewChange = (field, value) => {
    setReview((prev) => ({ ...prev, [field]: value }));
    setReviewError("");
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (review.status === "approved" && !review.finalExitDate) {
      setReviewError("Final exit date is required for approval");
      return;
    }
    setReviewing(true);
    try {
      const payload =
        review.status === "approved"
          ? {
              status: "approved",
              finalExitDate: review.finalExitDate,
              reviewRemarks: review.reviewRemarks.trim(),
            }
          : {
              status: "rejected",
              reviewRemarks: review.reviewRemarks.trim(),
            };

      const { data: res } = await axiosInstance.patch(`/resignations/${selected._id}/review`, payload);
      toast.success(res?.message || `Resignation ${review.status} successfully`);
      closeDialog();
      fetchData();
    } catch (err) {
      setReviewError(err?.response?.data?.message || err?.message || "Failed to review resignation");
    } finally {
      setReviewing(false);
    }
  };

  return (
    <ResignationsPage
      resignations={resignations}
      counts={counts}
      loading={loading}
      error={error}
      onRetry={fetchData}
      statusFilter={statusFilter}
      onStatusFilterChange={setStatusFilter}
      search={search}
      onSearchChange={setSearch}
      selected={selected}
      dialogMode={dialogMode}
      onView={openView}
      onReview={openReview}
      onCloseDialog={closeDialog}
      review={review}
      reviewError={reviewError}
      reviewing={reviewing}
      minDate={tomorrowISO()}
      onReviewChange={handleReviewChange}
      onReviewSubmit={handleReviewSubmit}
    />
  );
}
