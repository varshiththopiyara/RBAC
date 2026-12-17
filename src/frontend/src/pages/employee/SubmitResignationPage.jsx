import { Link } from "react-router-dom";
import {
  Loader2,
  AlertCircle,
  Clock,
  Send,
  Gavel,
  Mail,
  ClipboardList,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import FormField from "@/components/common/FormField";
import Callout from "@/components/common/Callout";
import DatePicker from "@/components/common/DatePicker";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { formatDate } from "@/lib/format";

const NEXT_STEPS = [
  {
    icon: Send,
    title: "You submit",
    text: "Your request is sent to HR right away.",
  },
  {
    icon: Gavel,
    title: "HR reviews",
    text: "HR approves or rejects it and confirms the final exit date.",
  },
  {
    icon: Mail,
    title: "You're notified",
    text: "You'll receive an email with the decision and any remarks.",
  },
  {
    icon: ClipboardList,
    title: "Exit questionnaire",
    text: "Once approved, share your feedback before you leave.",
  },
];

function NextSteps() {
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>What happens next</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-px before:bg-border">
          {NEXT_STEPS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="relative flex gap-3">
              <div className="z-10 flex size-9 shrink-0 items-center justify-center rounded-full border bg-card text-primary shadow-card">
                <Icon className="size-4" />
              </div>
              <div className="pt-1">
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}

export default function SubmitResignationPage({
  values,
  fieldErrors,
  error,
  submitting,
  checking,
  pendingRequest,
  minDate,
  onChange,
  onSubmit,
  onCancel,
  approvedRequest,
}) {
  console.log(error,"eroro")
  return (
    <>
      <PageHeader
        eyebrow="Resignation"
        title="Submit your resignation"
        description="Your request goes to HR for review. You'll get an email once it's decided."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {checking ? (
          <Card>
            <CardContent className="space-y-4">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-10 w-48" />
            </CardContent>
          </Card>
        ) : pendingRequest ? (
          <Callout
            tone="warning"
            icon={Clock}
            title="You already have a pending request"
            className="h-fit"
            action={
              <Button asChild size="sm" variant="outline">
                <Link to="/employee">View my resignations</Link>
              </Button>
            }
          >
            Submitted on {formatDate(pendingRequest.resignationDate)} with a
            proposed exit date of {formatDate(pendingRequest.proposedExitDate)}.
            You can submit a new one after HR reviews it.
          </Callout>
        ) : approvedRequest ? (
          <Callout
            tone="success"
            icon={CheckCircle2}
            title="Your resignation has already been approved"
            className="h-fit"
            action={
              <div className="flex flex-wrap gap-2">
                {approvedRequest.finalExitDate && (
                  <Button asChild size="sm">
                    <Link to="/employee/exit-questionnaire">
                      Fill exit questionnaire
                    </Link>
                  </Button>
                )}
                <Button asChild size="sm" variant="outline">
                  <Link to="/employee">View my resignations</Link>
                </Button>
              </div>
            }
          >
            Your final exit date is{" "}
            <strong>
              {formatDate(
                approvedRequest.finalExitDate ??
                  approvedRequest.proposedExitDate,
              )}
            </strong>
            . You cannot submit another resignation request.
          </Callout>
        ) : (
          <Card className="h-fit">
            <CardHeader className="border-b pb-4">
              <CardTitle>Resignation details</CardTitle>
              <CardDescription>
                Be as clear as you can. This helps HR process the request
                quickly.
              </CardDescription>
            </CardHeader>
            <form onSubmit={onSubmit} noValidate>
              <CardContent className="space-y-5 pt-5">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <FormField
                  id="reason"
                  label="Reason for leaving"
                  error={fieldErrors.reason}
                >
                  <Textarea
                    id="reason"
                    name="reason"
                    rows={6}
                    placeholder="e.g. Relocating to another city for family reasons"
                    value={values.reason}
                    onChange={onChange}
                    aria-invalid={!!fieldErrors.reason}
                  />
                </FormField>
                <FormField
                  id="proposedExitDate"
                  label="Proposed last working day"
                  error={fieldErrors.proposedExitDate}
                  hint="Must be a future date and not a national holiday. HR may set a different final date."
                >
                  <DatePicker
                    id="proposedExitDate"
                    minDate={minDate}
                    value={values.proposedExitDate}
                    onChange={(value) =>
                      onChange({ target: { name: "proposedExitDate", value } })
                    }
                    placeholder="Select exit date"
                    aria-invalid={!!fieldErrors.proposedExitDate}
                  />
                </FormField>
              </CardContent>
              <CardFooter className="mt-6 justify-end gap-2 border-t bg-muted/40 py-4">
                <Button type="button" variant="ghost" onClick={onCancel}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? <Loader2 className="animate-spin" /> : <Send />}
                  Submit resignation
                </Button>
              </CardFooter>
            </form>
          </Card>
        )}
        <NextSteps />
      </div>
    </>
  );
}
