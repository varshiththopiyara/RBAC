import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Input with a leading icon
export default function IconInput({ icon: Icon, className, ...props }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input className={cn("h-10 pl-9", className)} {...props} />
    </div>
  );
}
