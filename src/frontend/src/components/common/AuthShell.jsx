import { DoorOpen, ShieldCheck, CalendarCheck, MessageSquareText } from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";

const YEAR = new Date().getFullYear();

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Role-based access", text: "Employees, HR and admins each see exactly what they need." },
  { icon: CalendarCheck, title: "Holiday-aware dates", text: "Exit dates are checked against national holidays." },
  { icon: MessageSquareText, title: "Structured exit feedback", text: "Collect honest insights from every departing employee." },
];

// Split-screen frame shared by the login and register pages
export default function AuthShell({ title, description, children, footer }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-brand-gradient p-10 text-white lg:flex lg:flex-col">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
            <DoorOpen className="size-5" />
          </div>
          <span className="font-heading text-lg font-bold">Exit Management</span>
        </div>

        <div className="relative my-auto max-w-md py-12">
          <h2 className="text-4xl leading-tight font-bold">
            Offboarding, handled with care.
          </h2>
          <p className="mt-4 text-white/80">
            One place to submit resignations, review them, and capture the feedback that helps your team grow.
          </p>
          <ul className="mt-10 space-y-5">
            {HIGHLIGHTS.map(({ icon: Icon, title: t, text }) => (
              <li key={t} className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/12 ring-1 ring-white/20">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-white/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-white/60">© {YEAR} Exit Management</p>
      </aside>

      {/* Form panel */}
      <main className="relative flex flex-col items-center justify-center bg-background px-6 py-12">
        <ThemeToggle className="absolute top-4 right-4" />
        <div className="page-enter w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md shadow-black/10">
              <DoorOpen className="size-5" />
            </div>
            <span className="font-heading text-lg font-bold">Exit Management</span>
          </div>
          <h1 className="text-[28px] font-bold">{title}</h1>
          {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
