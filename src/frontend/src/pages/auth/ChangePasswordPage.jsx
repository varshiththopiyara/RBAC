import { Loader2, AlertCircle, ShieldAlert, Lock, KeyRound, Check } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import FormField from "@/components/common/FormField";
import IconInput from "@/components/common/IconInput";
import Callout from "@/components/common/Callout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const rules = (pwd, current) => [
  { label: "At least 8 characters", ok: pwd.length >= 8 },
  { label: "Different from your current password", ok: !!pwd && pwd !== current },
  { label: "Includes a number", ok: /\d/.test(pwd) },
  { label: "Includes upper and lower case", ok: /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) },
];

function PasswordChecklist({ password, current }) {
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Password checklist</CardTitle>
        <CardDescription>The first two are required.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {rules(password, current).map((r) => (
            <li key={r.label} className="flex items-center gap-2.5 text-sm">
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-full transition-colors",
                  r.ok ? "bg-success text-white" : "bg-muted text-muted-foreground",
                )}
              >
                <Check className="size-3" />
              </span>
              <span className={r.ok ? "" : "text-muted-foreground"}>{r.label}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function ChangePasswordPage({ values, fieldErrors, error, loading, isTemporary, onChange, onSubmit }) {
  return (
    <>
      <PageHeader eyebrow="Security" title="Change password" description="Choose a strong password you don't use anywhere else." />

      {isTemporary && (
        <Callout tone="warning" icon={ShieldAlert} title="Temporary password in use" className="mb-6">
          Your account was created with a temporary password. Set a new one to unlock the rest of the portal.
        </Callout>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <Card className="h-fit">
          <CardHeader className="border-b pb-4">
            <CardTitle>Update your password</CardTitle>
            <CardDescription>You'll stay signed in after changing it.</CardDescription>
          </CardHeader>
          <form onSubmit={onSubmit} noValidate>
            <CardContent className="space-y-4 pt-5">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <FormField id="currentPassword" label={isTemporary ? "Temporary password" : "Current password"} error={fieldErrors.currentPassword}>
                <IconInput icon={Lock} id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" value={values.currentPassword} onChange={onChange} aria-invalid={!!fieldErrors.currentPassword} />
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="newPassword" label="New password" error={fieldErrors.newPassword}>
                  <IconInput icon={KeyRound} id="newPassword" name="newPassword" type="password" autoComplete="new-password" value={values.newPassword} onChange={onChange} aria-invalid={!!fieldErrors.newPassword} />
                </FormField>
                <FormField id="confirmPassword" label="Confirm new password" error={fieldErrors.confirmPassword}>
                  <IconInput icon={KeyRound} id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" value={values.confirmPassword} onChange={onChange} aria-invalid={!!fieldErrors.confirmPassword} />
                </FormField>
              </div>
            </CardContent>
            <CardFooter className="mt-6 justify-end border-t bg-muted/40 py-4">
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="animate-spin" />}
                Update password
              </Button>
            </CardFooter>
          </form>
        </Card>
        <PasswordChecklist password={values.newPassword} current={values.currentPassword} />
      </div>
    </>
  );
}
