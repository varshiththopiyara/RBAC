import { Link } from "react-router-dom";
import { FileText, Clock, CheckCircle2, XCircle, MessageSquareText, AlertCircle, ArrowRight, Inbox, LayoutDashboard } from "lucide-react";
import HeroBanner from "@/components/common/HeroBanner";
import StatCard from "@/components/common/StatCard";
import EmptyState from "@/components/common/EmptyState";
import TableSkeleton from "@/components/common/TableSkeleton";
import UserCell from "@/components/common/UserCell";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";

const STAT_CARDS = [
  { key: "totalResignations", label: "Total resignations", icon: FileText, tone: "primary" },
  { key: "pendingResignations", label: "Pending review", icon: Clock, tone: "warning" },
  { key: "approvedResignations", label: "Approved", icon: CheckCircle2, tone: "success" },
  { key: "rejectedResignations", label: "Rejected", icon: XCircle, tone: "destructive" },
  { key: "totalExitResponses", label: "Exit responses", icon: MessageSquareText, tone: "info" },
];

const BREAKDOWN = [
  { key: "pendingResignations", label: "Pending", color: "bg-warning" },
  { key: "approvedResignations", label: "Approved", color: "bg-success" },
  { key: "rejectedResignations", label: "Rejected", color: "bg-destructive" },
];

function StatusBreakdown({ stats, loading }) {
  const total = stats?.totalResignations ?? 0;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Status breakdown</CardTitle>
        <CardDescription>Share of all resignation requests</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {loading ? (
          <Skeleton className="h-3 w-full" />
        ) : (
          <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-muted">
            {total > 0 &&
              BREAKDOWN.map((b) => (
                <div
                  key={b.key}
                  className={`${b.color} h-full transition-all duration-700`}
                  style={{ width: `${(stats[b.key] / total) * 100}%` }}
                />
              ))}
          </div>
        )}
        <ul className="space-y-3">
          {BREAKDOWN.map((b) => {
            const value = stats?.[b.key] ?? 0;
            const pct = total ? Math.round((value / total) * 100) : 0;
            return (
              <li key={b.key} className="flex items-center gap-3 text-sm">
                <span className={`size-2.5 rounded-full ${b.color}`} />
                <span className="flex-1 text-muted-foreground">{b.label}</span>
                <span className="font-semibold tabular-nums">{loading ? "–" : value}</span>
                <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">{loading ? "" : `${pct}%`}</span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function HRDashboardPage({ firstName, stats, pending, loading, error, onRetry }) {
  const pendingCount = stats?.pendingResignations ?? 0;
  return (
    <>
      <HeroBanner
        eyebrow="HR dashboard"
        title={`Good to see you, ${firstName}`}
        description={
          loading
            ? "Loading the latest resignation activity…"
            : pendingCount > 0
              ? `You have ${pendingCount} resignation request${pendingCount === 1 ? "" : "s"} waiting for review.`
              : "You're all caught up. No requests are waiting for review."
        }
        icon={LayoutDashboard}
        actions={
          <Button asChild className="border border-white/20 bg-white/12 text-white shadow-none backdrop-blur hover:bg-white/20">
            <Link to="/hr/resignations">
              Review requests <ArrowRight />
            </Link>
          </Button>
        }
      />

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle />
          <AlertDescription className="flex items-center justify-between gap-4">
            {error}
            <Button size="sm" variant="outline" onClick={onRetry}>Retry</Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STAT_CARDS.map((card) => (
          <StatCard key={card.key} label={card.label} icon={card.icon} tone={card.tone} value={stats?.[card.key] ?? 0} loading={loading} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="gap-0 pb-0">
          <CardHeader className="border-b pb-4">
            <CardTitle>Awaiting your review</CardTitle>
            <CardDescription>The most recent pending requests</CardDescription>
            <CardAction>
              <Button asChild variant="ghost" size="sm" className="text-primary">
                <Link to="/hr/resignations">
                  View all <ArrowRight />
                </Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="px-0">
            {loading ? (
              <TableSkeleton rows={3} />
            ) : pending.length === 0 ? (
              <EmptyState icon={Inbox} title="All caught up" description="There are no pending resignation requests right now." />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Employee</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Proposed exit</TableHead>
                    <TableHead className="pr-6">Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pending.map((r) => (
                    <TableRow key={r._id}>
                      <TableCell className="py-3 pl-6">
                        <UserCell name={r.employee?.name} email={r.employee?.email} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.resignationDate)}</TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.proposedExitDate)}</TableCell>
                      <TableCell className="max-w-[220px] truncate pr-6 text-muted-foreground" title={r.reason}>{r.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
        <StatusBreakdown stats={stats} loading={loading} />
      </div>
    </>
  );
}
