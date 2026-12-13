import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";

const PALETTE = [
  "bg-primary/12 text-primary",
  "bg-info/15 text-info",
  "bg-success/15 text-success",
  "bg-warning/20 text-[color-mix(in_oklch,var(--warning)_70%,var(--foreground))]",
  "bg-destructive/12 text-destructive",
];

// Stable color per person so the same employee always gets the same avatar tint
const toneFor = (seed = "") => PALETTE[[...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % PALETTE.length];

export default function UserCell({ name, email, size = "default" }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar className={size === "lg" ? "size-10" : "size-8"}>
        <AvatarFallback className={cn("text-xs font-semibold", toneFor(email || name))}>{getInitials(name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate font-medium">{name ?? "Unknown"}</p>
        {email && <p className="truncate text-xs text-muted-foreground">{email}</p>}
      </div>
    </div>
  );
}
