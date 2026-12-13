import { Link } from "react-router-dom";
import { FileText, Plus, CalendarCheck, ClipboardList, AlertCircle, Route, ArrowRight } from "lucide-react";
import HeroBanner from "@/components/common/HeroBanner";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import TableSkeleton from "@/components/common/TableSkeleton";
import Callout from "@/components/common/Callout";
import ResignationTracker from "@/components/common/ResignationTracker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";

export default function MyResignationsPage({
  firstName,
  resignations,
  latest,
  loading,
  error,
  onRetry,
  canSubmit,
  approvedResignation,
}) {
  return (
    <>
      <HeroBanner
        eyebrow="Employee workspace"
        title={`Hi ${firstName}, welcome back`}
        description="Track your resignation requests and complete your exit steps, all in one place."
        icon={Route}
        actions={
          canSubmit && (
            <Button asChild className="border border-white/20 bg-white/12 text-white shadow-none backdrop-blur hover:bg-white/20">
              <Link to="/employee/resign">
                <Plus /> New resignation
              </Link>
            </Button>
          )
        }
      />

      {approvedResignation && (
        <Callout
          tone="success"
          icon={CalendarCheck}
          title="Your resignation was approved"
          className="mb-6"
          action={
            <Button asChild size="sm">
              <Link to="/employee/exit-questionnaire">
                <ClipboardList /> Open exit questionnaire
              </Link>
            </Button>
          }
        >
          Your final exit date is <strong className="text-foreground">{formatDate(approvedResignation.finalExitDate)}</strong>. Please share your feedback before you leave.
        </Callout>
      )}

      {(loading || latest) && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Current request</CardTitle>
            <CardDescription>Where your latest resignation stands</CardDescription>
          </CardHeader>
          <CardContent className="pt-2 pb-2">
            {loading ? <Skeleton className="h-16 w-full" /> : <ResignationTracker resignation={latest} />}
          </CardContent>
        </Card>
      )}

      <Card className="gap-0 pb-0">
        <CardHeader className="border-b pb-4">
          <CardTitle>Request history</CardTitle>
          <CardDescription>All your resignation requests, most recent first</CardDescription>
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
            <EmptyState
              icon={FileText}
              title="No resignation requests yet"
              description="When you submit a resignation, it will show up here along with HR's decision."
              action={
                <Button asChild>
                  <Link to="/employee/resign">
                    Submit resignation <ArrowRight />
                  </Link>
                </Button>
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Submitted</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Proposed exit</TableHead>
                  <TableHead>Final exit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6">HR remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resignations.map((r) => (
                  <TableRow key={r._id}>
                    <TableCell className="py-3.5 pl-6 font-medium whitespace-nowrap">{formatDate(r.resignationDate)}</TableCell>
                    <TableCell className="max-w-xs truncate" title={r.reason}>{r.reason}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.proposedExitDate)}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.finalExitDate)}</TableCell>
                    <TableCell><StatusBadge status={r.status} /></TableCell>
                    <TableCell className="max-w-xs truncate pr-6 text-muted-foreground" title={r.reviewRemarks}>
                      {r.reviewRemarks || "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
