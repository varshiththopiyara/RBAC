import { Check, X, Clock, FileText, Gavel, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";

// Builds the four-step journey for a single resignation
const buildSteps = (r) => {
  const decided = r.status !== "pending";
  const approved = r.status === "approved";
  const rejected = r.status === "rejected";
  return [
    { icon: FileText, title: "Submitted", meta: formatDate(r.resignationDate), state: "done" },
    { icon: Gavel, title: "HR review", meta: decided ? "Completed" : "In progress", state: decided ? "done" : "current" },
    {
      icon: approved ? Check : rejected ? X : Clock,
      title: rejected ? "Rejected" : "Approved",
      meta: approved ? `Exit on ${formatDate(r.finalExitDate)}` : rejected ? "See HR remarks" : "Awaiting decision",
      state: approved ? "done" : rejected ? "failed" : "upcoming",
    },
    {
      icon: ClipboardList,
      title: "Exit questionnaire",
      meta: approved ? "Ready for you" : rejected ? "Not required" : "After approval",
      state: approved ? "current" : rejected ? "skipped" : "upcoming",
    },
  ];
};

const DOT = {
  done: "bg-success text-white ring-success/20",
  current: "bg-primary text-primary-foreground ring-primary/15",
  failed: "bg-destructive text-white ring-destructive/20",
  upcoming: "bg-muted text-muted-foreground ring-transparent",
  skipped: "bg-muted text-muted-foreground/50 ring-transparent",
};

export default function ResignationTracker({ resignation }) {
  const steps = buildSteps(resignation);
  return (
    <ol className="grid gap-6 sm:grid-cols-4 sm:gap-2">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const nextDone = steps[i + 1] && ["done", "current", "failed"].includes(steps[i + 1].state);
        return (
          <li key={step.title} className="relative flex gap-3 sm:flex-col sm:items-center sm:text-center">
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "absolute top-5 left-[calc(50%+24px)] hidden h-0.5 w-[calc(100%-48px)] rounded-full sm:block",
                  nextDone ? "bg-success/60" : "bg-border",
                )}
              />
            )}
            <div className={cn("relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full ring-4", DOT[step.state])}>
              <Icon className="size-[18px]" />
            </div>
            <div>
              <p className={cn("text-sm font-semibold", step.state === "skipped" && "text-muted-foreground")}>{step.title}</p>
              <p className="text-xs text-muted-foreground">{step.meta}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
