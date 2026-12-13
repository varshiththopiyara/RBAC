import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export const TONE_STYLES = {
  primary: "bg-primary/10 text-primary",
  warning: "bg-warning/15 text-[color-mix(in_oklch,var(--warning)_75%,var(--foreground))]",
  success: "bg-success/12 text-success",
  destructive: "bg-destructive/10 text-destructive",
  info: "bg-info/12 text-info",
};

const BAR = {
  primary: "bg-primary",
  warning: "bg-warning",
  success: "bg-success",
  destructive: "bg-destructive",
  info: "bg-info",
};

export default function StatCard({ label, value, icon: Icon, tone = "primary", hint, loading }) {
  return (
    <Card className="group relative gap-0 p-5 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md">
      <span className={cn("absolute inset-x-0 top-0 h-0.5 opacity-70", BAR[tone])} />
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
        {Icon && (
          <div className={cn("flex size-9 items-center justify-center rounded-lg", TONE_STYLES[tone])}>
            <Icon className="size-[18px]" />
          </div>
        )}
      </div>
      {loading ? (
        <Skeleton className="mt-3 h-9 w-14" />
      ) : (
        <p className="mt-2 font-heading text-3xl font-bold tracking-tight tabular-nums">{value}</p>
      )}
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </Card>
  );
}
