import { cn } from "@/lib/utils";

const TONES = {
  success: "border-success/30 bg-success/8 [--tone:var(--success)]",
  warning: "border-warning/40 bg-warning/10 [--tone:var(--warning)]",
  info: "border-info/30 bg-info/8 [--tone:var(--info)]",
  primary: "border-primary/25 bg-primary/6 [--tone:var(--primary)]",
};

// Tinted notice box with an icon chip; works in light and dark mode via theme tokens
export default function Callout({ tone = "info", icon: Icon, title, children, action, className }) {
  return (
    <div className={cn("flex gap-4 rounded-xl border p-4", TONES[tone], className)}>
      {Icon && (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-(--tone)/15 text-[color-mix(in_oklch,var(--tone)_80%,var(--foreground))]">
          <Icon className="size-[18px]" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="mt-0.5 text-sm text-muted-foreground">{children}</div>}
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
}
