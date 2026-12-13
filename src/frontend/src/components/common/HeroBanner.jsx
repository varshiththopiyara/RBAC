import { cn } from "@/lib/utils";

// Gradient welcome banner shown at the top of dashboards
export default function HeroBanner({ eyebrow, title, description, actions, icon: Icon, className }) {
  return (
    <section
      className={cn(
        "relative mb-6 overflow-hidden rounded-2xl bg-brand-gradient p-6 text-white shadow-md shadow-black/5 md:p-8",
        className,
      )}
    >
      <div className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      {Icon && (
        <Icon className="pointer-events-none absolute -right-6 -bottom-8 size-44 text-white/[0.06]" strokeWidth={1.25} />
      )}
      <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          {eyebrow && <p className="text-xs font-semibold tracking-widest text-white/70 uppercase">{eyebrow}</p>}
          <h1 className="mt-1 text-2xl font-bold md:text-3xl">{title}</h1>
          {description && <p className="mt-2 text-sm text-white/80">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </section>
  );
}
