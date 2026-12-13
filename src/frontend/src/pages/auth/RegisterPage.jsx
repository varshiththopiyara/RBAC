import { Link } from "react-router-dom";
import { Loader2, AlertCircle, Mail, Lock, User, ArrowRight } from "lucide-react";
import AuthShell from "@/components/common/AuthShell";
import FormField from "@/components/common/FormField";
import IconInput from "@/components/common/IconInput";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function RegisterPage({ values, fieldErrors, error, loading, onChange, onSubmit }) {
  return (
    <AuthShell
      title="Create your account"
      description="Register as an employee. HR accounts are created by an admin."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <FormField id="name" label="Full name" error={fieldErrors.name}>
          <IconInput icon={User} id="name" name="name" autoComplete="name" placeholder="Jane Doe" value={values.name} onChange={onChange} aria-invalid={!!fieldErrors.name} />
        </FormField>
        <FormField id="email" label="Work email" error={fieldErrors.email}>
          <IconInput icon={Mail} id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={onChange} aria-invalid={!!fieldErrors.email} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="password" label="Password" error={fieldErrors.password} hint="8+ characters">
            <IconInput icon={Lock} id="password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={onChange} aria-invalid={!!fieldErrors.password} />
          </FormField>
          <FormField id="confirmPassword" label="Confirm" error={fieldErrors.confirmPassword}>
            <IconInput icon={Lock} id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" value={values.confirmPassword} onChange={onChange} aria-invalid={!!fieldErrors.confirmPassword} />
          </FormField>
        </div>
        <Button type="submit" size="lg" className="mt-2 h-10 w-full" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />}
          Create account
          {!loading && <ArrowRight />}
        </Button>
      </form>
    </AuthShell>
  );
}
