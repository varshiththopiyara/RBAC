import { cn } from "@/lib/utils";

const TONE_VAR = {
  pending: "var(--warning)",
  approved: "var(--success)",
  rejected: "var(--destructive)",
};

// Pill with a colored dot; text is mixed toward the foreground so it stays readable in both themes
export default function StatusBadge({ status, className }) {
  return (
    <span
      style={{ "--tone": TONE_VAR[status] ?? "var(--muted-foreground)" }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        "bg-(--tone)/12 text-[color-mix(in_oklch,var(--tone)_75%,var(--foreground))] ring-1 ring-(--tone)/25 ring-inset",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-(--tone)" />
      {status}
    </span>
  );
}
