import { Search, FileText, AlertCircle, Loader2, Eye, Gavel, CheckCircle2, XCircle, CalendarDays } from "lucide-react";
import UserCell from "@/components/common/UserCell";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import TableSkeleton from "@/components/common/TableSkeleton";
import FormField from "@/components/common/FormField";
import DatePicker from "@/components/common/DatePicker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

function DetailRow({ label, children }) {
  return (
    <div className="grid grid-cols-3 gap-2 py-2.5 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="col-span-2">{children}</dd>
    </div>
  );
}

function ResignationDetails({ resignation }) {
  return (
    <dl className="divide-y rounded-xl border px-4">
      <DetailRow label="Status"><StatusBadge status={resignation.status} /></DetailRow>
      <DetailRow label="Submitted">{formatDate(resignation.resignationDate)}</DetailRow>
      <DetailRow label="Proposed exit">{formatDate(resignation.proposedExitDate)}</DetailRow>
      <DetailRow label="Final exit">{formatDate(resignation.finalExitDate)}</DetailRow>
      <DetailRow label="Reason"><p className="whitespace-pre-wrap">{resignation.reason}</p></DetailRow>
      {resignation.status !== "pending" && (
        <>
          <DetailRow label="Reviewed by">{resignation.reviewedBy?.name ?? "—"}</DetailRow>
          <DetailRow label="Remarks">{resignation.reviewRemarks || "—"}</DetailRow>
        </>
      )}
    </dl>
  );
}

function ReviewForm({ resignation, review, reviewError, reviewing, minDate, onReviewChange, onReviewSubmit, onCancel }) {
  const isApprove = review.status === "approved";
  return (
    <form onSubmit={onReviewSubmit} noValidate className="space-y-4">
      <div className="rounded-xl border bg-muted/40 p-4 text-sm">
        <UserCell name={resignation.employee?.name} email={resignation.employee?.email} />
        <p className="mt-3 text-muted-foreground">{resignation.reason}</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5" /> Proposed exit: <span className="font-medium text-foreground">{formatDate(resignation.proposedExitDate)}</span>
        </p>
      </div>

      {reviewError && (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>{reviewError}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-2 gap-2">
        {[
          { value: "approved", label: "Approve", icon: CheckCircle2, active: "border-success bg-success/10 text-success ring-2 ring-success/20" },
          { value: "rejected", label: "Reject", icon: XCircle, active: "border-destructive bg-destructive/10 text-destructive ring-2 ring-destructive/20" },
        ].map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onReviewChange("status", opt.value)}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all",
              review.status === opt.value ? opt.active : "text-muted-foreground hover:bg-muted",
            )}
          >
            <opt.icon className="size-4" />
            {opt.label}
          </button>
        ))}
      </div>

      {isApprove && (
        <FormField id="finalExitDate" label="Final exit date" hint="Must be a future date and not a national holiday.">
          <DatePicker
            id="finalExitDate"
            minDate={minDate}
            className="w-52"
            value={review.finalExitDate}
            onChange={(value) => onReviewChange("finalExitDate", value)}
            placeholder="Select exit date"
          />
        </FormField>
      )}

      <FormField id="reviewRemarks" label="Remarks" hint="Included in the email sent to the employee.">
        <Textarea
          id="reviewRemarks"
          rows={3}
          placeholder={isApprove ? "e.g. Please complete the knowledge transfer" : "e.g. Please discuss with your manager"}
          value={review.reviewRemarks}
          onChange={(e) => onReviewChange("reviewRemarks", e.target.value)}
        />
      </FormField>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant={isApprove ? "default" : "destructive"} disabled={reviewing}>
          {reviewing && <Loader2 className="animate-spin" />}
          {isApprove ? "Approve resignation" : "Reject resignation"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export default function ResignationsPage({
  resignations,
  counts,
  loading,
  error,
  onRetry,
  statusFilter,
  onStatusFilterChange,
  search,
  onSearchChange,
  selected,
  dialogMode,
  onView,
  onReview,
  onCloseDialog,
  review,
  reviewError,
  reviewing,
  minDate,
  onReviewChange,
  onReviewSubmit,
}) {
  return (
    <>
      <PageHeader eyebrow="Requests" title="Resignations" description="Review and act on resignation requests from employees." />

      <Card className="gap-0 pb-0">
        <CardHeader className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={statusFilter} onValueChange={onStatusFilterChange}>
            <TabsList>
              {FILTERS.map((f) => (
                <TabsTrigger key={f.value} value={f.value}>
                  {f.label}
                  <span className="ml-1 rounded-full bg-foreground/8 px-1.5 text-[11px] font-semibold tabular-nums">{counts[f.value]}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative w-full sm:w-64">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search name, email, reason"
              className="h-9 pl-9"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="px-0">
          {loading ? (
            <TableSkeleton />
          ) : error ? (
            <div className="p-6">
              <Alert variant="destructive">
                <AlertCircle />
                <AlertDescription className="flex items-center justify-between gap-4">
                  {error}
                  <Button size="sm" variant="outline" onClick={onRetry}>Retry</Button>
                </AlertDescription>
              </Alert>
            </div>
          ) : resignations.length === 0 ? (
            <EmptyState icon={FileText} title="No resignations found" description="Try a different filter or search term." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Employee</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Proposed exit</TableHead>
                  <TableHead>Final exit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resignations.map((r) => (
                  <TableRow key={r._id}>
                    <TableCell className="py-3 pl-6">
                      <UserCell name={r.employee?.name} email={r.employee?.email} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.resignationDate)}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.proposedExitDate)}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.finalExitDate)}</TableCell>
                    <TableCell><StatusBadge status={r.status} /></TableCell>
                    <TableCell className="pr-6 text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" onClick={() => onView(r)}>
                          <Eye /> View
                        </Button>
                        {r.status === "pending" && (
                          <Button size="sm" onClick={() => onReview(r)}>
                            <Gavel /> Review
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!dialogMode} onOpenChange={(open) => !open && onCloseDialog()}>
        <DialogContent className="sm:max-w-lg">
          {selected && dialogMode === "view" && (
            <>
              <DialogHeader>
                <DialogTitle>Resignation details</DialogTitle>
                <DialogDescription>Submitted on {formatDate(selected.resignationDate)}</DialogDescription>
              </DialogHeader>
              <UserCell name={selected.employee?.name} email={selected.employee?.email} size="lg" />
              <ResignationDetails resignation={selected} />
              {selected.status === "pending" && (
                <DialogFooter>
                  <Button onClick={() => onReview(selected)}>
                    <Gavel /> Review this request
                  </Button>
                </DialogFooter>
              )}
            </>
          )}
          {selected && dialogMode === "review" && (
            <>
              <DialogHeader>
                <DialogTitle>Review resignation</DialogTitle>
                <DialogDescription>The employee will be notified by email of your decision.</DialogDescription>
              </DialogHeader>
              <ReviewForm
                resignation={selected}
                review={review}
                reviewError={reviewError}
                reviewing={reviewing}
                minDate={minDate}
                onReviewChange={onReviewChange}
                onReviewSubmit={onReviewSubmit}
                onCancel={onCloseDialog}
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
