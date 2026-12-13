import { Link } from "react-router-dom";
import { Loader2, AlertCircle, CheckCircle2, ClipboardList, CalendarCheck, Send } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";

function OptionChips({ question, value, onAnswer }) {
  return (
    <div role="radiogroup" aria-labelledby={`${question.id}-label`} className="flex flex-wrap gap-2">
      {question.options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onAnswer(question.id, opt)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
              active
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "bg-background hover:border-primary/40 hover:bg-accent",
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function QuestionCard({ index, question, value, error, onAnswer }) {
  const answered = !!value?.trim();
  return (
    <Card className={cn("gap-3 p-5 transition-colors", error && "border-destructive/50", answered && !error && "border-primary/25")}>
      <div className="flex gap-3">
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
            answered ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
          )}
        >
          {answered ? <CheckCircle2 className="size-4" /> : index + 1}
        </span>
        <p id={`${question.id}-label`} className="pt-0.5 font-semibold">{question.questionText}</p>
      </div>
      <div className="pl-10">
        {question.type === "select" ? (
          <OptionChips question={question} value={value} onAnswer={onAnswer} />
        ) : (
          <Textarea
            id={question.id}
            rows={3}
            placeholder="Type your answer…"
            value={value}
            onChange={(e) => onAnswer(question.id, e.target.value)}
            aria-invalid={!!error}
            aria-labelledby={`${question.id}-label`}
          />
        )}
        {error && <p className="mt-2 text-xs font-medium text-destructive">{error}</p>}
      </div>
    </Card>
  );
}

export default function ExitQuestionnairePage({
  loading,
  resignation,
  questions,
  answers,
  answeredCount,
  fieldErrors,
  error,
  submitting,
  submitted,
  onAnswer,
  onSubmit,
}) {
  const progress = Math.round((answeredCount / questions.length) * 100);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Offboarding"
        title="Exit questionnaire"
        description="Your honest feedback helps us improve. Responses are shared with HR only."
      />

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : !resignation ? (
        <Card>
          <EmptyState
            icon={ClipboardList}
            title="Questionnaire not available yet"
            description="It opens once HR approves your resignation and confirms your final exit date."
            action={
              <Button asChild variant="outline">
                <Link to="/employee">View my resignations</Link>
              </Button>
            }
          />
        </Card>
      ) : submitted ? (
        <Card>
          <EmptyState
            icon={CheckCircle2}
            title="Thank you for your feedback"
            description="Your exit questionnaire has been submitted. We wish you the very best in what comes next."
          />
        </Card>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <Card className="sticky top-20 z-20 gap-2 p-4 backdrop-blur supports-[backdrop-filter]:bg-card/90">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <CalendarCheck className="size-4" /> Final exit: <strong className="text-foreground">{formatDate(resignation.finalExitDate)}</strong>
              </span>
              <span className="font-semibold tabular-nums">
                {answeredCount}/{questions.length} answered
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-brand-gradient transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </Card>

          {error && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {questions.map((q, index) => (
            <QuestionCard key={q.id} index={index} question={q} value={answers[q.id]} error={fieldErrors[q.id]} onAnswer={onAnswer} />
          ))}

          <div className="flex justify-end pt-2">
            <Button type="submit" size="lg" className="h-10 px-5" disabled={submitting}>
              {submitting ? <Loader2 className="animate-spin" /> : <Send />}
              Submit questionnaire
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
