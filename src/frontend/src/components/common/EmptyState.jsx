export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
      {Icon && (
        <div className="relative mb-3">
          <div className="absolute inset-0 scale-150 rounded-full bg-primary/10 blur-xl" />
          <div className="relative flex size-14 items-center justify-center rounded-2xl border bg-card text-primary shadow-card">
            <Icon className="size-6" />
          </div>
        </div>
      )}
      <p className="font-heading text-base font-semibold">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
