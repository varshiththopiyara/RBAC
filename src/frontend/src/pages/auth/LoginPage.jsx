import { Link } from "react-router-dom";
import { Loader2, AlertCircle, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
import AuthShell from "@/components/common/AuthShell";
import FormField from "@/components/common/FormField";
import IconInput from "@/components/common/IconInput";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LoginPage({ values, error, loading, onChange, onSubmit, demoAccounts, onDemoSelect }) {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in with your work email to continue."
      footer={
        <>
          New employee?{" "}
          <Link to="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {error && (
          <Alert variant="destructive">
            <AlertCircle />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <FormField id="email" label="Email">
          <IconInput icon={Mail} id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={onChange} />
        </FormField>
        <FormField id="password" label="Password">
          <IconInput icon={Lock} id="password" name="password" type="password" autoComplete="current-password" placeholder="••••••••" value={values.password} onChange={onChange} />
        </FormField>
        <Button type="submit" size="lg" className="h-10 w-full" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : null}
          Sign in
          {!loading && <ArrowRight />}
        </Button>
      </form>

      {demoAccounts?.length > 0 && (
        <div className="mt-8 rounded-xl border border-dashed border-primary/30 bg-primary/5 p-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" /> Preview mode: mock accounts, any password
          </p>
          <div className="flex flex-wrap gap-2">
            {demoAccounts.map((acc) => (
              <Button key={acc.email} type="button" variant="outline" size="sm" className="bg-background" onClick={() => onDemoSelect(acc.email)}>
                {acc.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </AuthShell>
  );
}
