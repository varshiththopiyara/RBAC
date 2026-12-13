import { useMemo, useState } from "react";
import { toast } from "sonner";
import useOnlyFetchHook from "@/hooks/useOnlyFetchHook";
import { tomorrowISO } from "@/lib/format";
import ResignationsPage from "@/pages/hr/ResignationsPage";

const EMPTY_REVIEW = { status: "approved", finalExitDate: "", reviewRemarks: "" };

// Shared by HR (/hr/resignations) and Admin (/admin/resignations): both may list and review
export default function ResignationsContainer() {
  const { data, isLoading: loading, isError, fetchData } = useOnlyFetchHook("/resignations");
  const resignations = useMemo(() => data?.resignations ?? [], [data]);
  const error = isError ?? "";

  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [selected, setSelected] = useState(null);
  const [dialogMode, setDialogMode] = useState(null); // "view" | "review" | null
  const [review, setReview] = useState(EMPTY_REVIEW);
  const [reviewError, setReviewError] = useState("");
  const [reviewing, setReviewing] = useState(false);

  const counts = useMemo(() => {
    const c = { all: resignations.length, pending: 0, approved: 0, rejected: 0 };
    resignations.forEach((r) => (c[r.status] += 1));
    return c;
  }, [resignations]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return resignations.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!term) return true;
      return [r.employee?.name, r.employee?.email, r.reason].some((v) => v?.toLowerCase().includes(term));
    });
  }, [resignations, statusFilter, search]);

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
      // TODO: integrate PATCH /api/resignations/:id/review
      throw new Error("Review resignation API is not integrated yet");
    } catch (err) {
      setReviewError(err?.response?.data?.message || err?.message || "Failed to review resignation");
    } finally {
      setReviewing(false);
    }
  };

  return (
    <ResignationsPage
      resignations={filtered}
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
