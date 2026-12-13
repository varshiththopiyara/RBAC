import { Search, MessageSquareText, AlertCircle, Eye } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge from "@/components/common/StatusBadge";
import UserCell from "@/components/common/UserCell";
import EmptyState from "@/components/common/EmptyState";
import TableSkeleton from "@/components/common/TableSkeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDate } from "@/lib/format";

export default function ExitResponsesPage({
  responses,
  total,
  loading,
  error,
  onRetry,
  search,
  onSearchChange,
  selected,
  onSelect,
  onClose,
}) {
  return (
    <>
      <PageHeader eyebrow="Feedback" title="Exit responses" description="Feedback submitted by employees through the exit questionnaire." />

      <Card className="gap-0 pb-0">
        <CardHeader className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Submissions</CardTitle>
            <CardDescription>{total} total</CardDescription>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search employee" className="h-9 pl-9" value={search} onChange={(e) => onSearchChange(e.target.value)} />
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
          ) : responses.length === 0 ? (
            <EmptyState icon={MessageSquareText} title="No exit responses" description="Responses appear here once employees submit their questionnaire." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Employee</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Final exit</TableHead>
                  <TableHead>Answers</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {responses.map((r) => (
                  <TableRow key={r._id}>
                    <TableCell className="py-3 pl-6">
                      <UserCell name={r.employeeId?.name} email={r.employeeId?.email} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.submittedAt)}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.resignationId?.finalExitDate)}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary tabular-nums">
                        {r.responses.length} answers
                      </span>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <Button size="sm" variant="ghost" onClick={() => onSelect(r)}>
                        <Eye /> View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.employeeId?.name ?? "Exit response"}</DialogTitle>
                <DialogDescription className="flex flex-wrap items-center gap-2">
                  <span>Submitted {formatDate(selected.submittedAt)}</span>
                  {selected.resignationId && (
                    <>
                      <span>·</span>
                      <span>Final exit {formatDate(selected.resignationId.finalExitDate)}</span>
                      <StatusBadge status={selected.resignationId.status} />
                    </>
                  )}
                </DialogDescription>
              </DialogHeader>
              <ol className="space-y-4">
                {selected.responses.map((item, i) => (
                    <li key={i} className="flex gap-3 rounded-xl border bg-muted/30 p-4">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-xs font-bold text-primary">{i + 1}</span>
                    <div>
                      <p className="text-sm font-semibold">{item.questionText}</p>
                      <p className="mt-1.5 text-sm whitespace-pre-wrap text-muted-foreground">{item.response}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
