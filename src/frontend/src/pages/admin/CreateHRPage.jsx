import { Loader2, AlertCircle, UserPlus, Copy, Check, KeyRound, Mail, User, ShieldCheck, Lock, Info } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import FormField from "@/components/common/FormField";
import IconInput from "@/components/common/IconInput";
import Callout from "@/components/common/Callout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

const FACTS = [
  { icon: ShieldCheck, text: "The account gets the HR role: review resignations, view stats and exit responses." },
  { icon: Lock, text: "A random temporary password is generated and shown to you once." },
  { icon: KeyRound, text: "On first sign-in, the HR user must set their own password before anything else." },
];

export default function CreateHRPage({
  values,
  fieldErrors,
  error,
  loading,
  created,
  copied,
  onChange,
  onSubmit,
  onCopy,
  onDismissCreated,
}) {
  return (
    <>
      <PageHeader eyebrow="Administration" title="Create HR account" description="Invite a new HR team member to the portal." />

      {created && (
        <Card className="mb-6 overflow-hidden border-success/40 pt-0">
          <div className="flex items-center gap-3 border-b border-success/20 bg-success/10 px-5 py-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-success text-white">
              <Check className="size-4" />
            </div>
            <div>
              <p className="font-semibold">Account created for {created.name}</p>
              <p className="text-xs text-muted-foreground">Share these credentials securely. The temporary password is shown only once.</p>
            </div>
          </div>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border bg-muted/40 p-4">
                <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Email</dt>
                <dd className="mt-1 font-medium">{created.email}</dd>
              </div>
              <div className="rounded-xl border bg-muted/40 p-4">
                <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Temporary password</dt>
                <dd className="mt-1 font-mono text-base font-semibold tracking-wide text-primary">{created.temporaryPassword}</dd>
              </div>
            </dl>
          </CardContent>
          <CardFooter className="justify-end gap-2 pb-4">
            <Button variant="ghost" onClick={onDismissCreated}>Done</Button>
            <Button onClick={onCopy}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Copy credentials"}
            </Button>
          </CardFooter>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="h-fit">
          <CardHeader className="border-b pb-4">
            <CardTitle>HR details</CardTitle>
            <CardDescription>Who should we create an account for?</CardDescription>
          </CardHeader>
          <form onSubmit={onSubmit} noValidate>
            <CardContent className="space-y-4 pt-5">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <FormField id="name" label="Full name" error={fieldErrors.name}>
                <IconInput icon={User} id="name" name="name" placeholder="Jane Doe" value={values.name} onChange={onChange} aria-invalid={!!fieldErrors.name} />
              </FormField>
              <FormField id="email" label="Work email" error={fieldErrors.email}>
                <IconInput icon={Mail} id="email" name="email" type="email" placeholder="name@company.com" value={values.email} onChange={onChange} aria-invalid={!!fieldErrors.email} />
              </FormField>
            </CardContent>
            <CardFooter className="mt-6 justify-end border-t bg-muted/40 py-4">
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : <UserPlus />}
                Create HR account
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Callout tone="primary" icon={Info} title="How HR accounts work" className="h-fit">
          <ul className="mt-2 space-y-3">
            {FACTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-2.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Callout>
      </div>
    </>
  );
}
