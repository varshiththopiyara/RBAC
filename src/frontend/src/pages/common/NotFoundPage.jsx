import { Link } from "react-router-dom";
import { Compass, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-4 overflow-hidden bg-background p-6 text-center">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[480px] -translate-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative flex size-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md shadow-black/10">
        <Compass className="size-8" />
      </div>
      <p className="relative bg-brand-gradient bg-clip-text font-heading text-7xl font-extrabold text-transparent">404</p>
      <p className="relative max-w-sm text-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
      <Button asChild className="relative mt-2">
        <Link to="/">
          <ArrowLeft /> Back to home
        </Link>
      </Button>
    </div>
  );
}
