import { useState } from "react";
import { toast } from "sonner";
import useOnlyFetchHook from "@/hooks/useOnlyFetchHook";
import { EXIT_QUESTIONS } from "@/constants/exitQuestions";
import ExitQuestionnairePage from "@/pages/employee/ExitQuestionnairePage";

const emptyAnswers = () => Object.fromEntries(EXIT_QUESTIONS.map((q) => [q.id, ""]));

export default function ExitQuestionnaireContainer() {
  // The questionnaire is only open for an approved resignation with a final exit date
  const { data: myResignationsData, isLoading: loading } = useOnlyFetchHook("/resignations/my");
  const resignation =
    (myResignationsData?.resignations ?? []).find((r) => r.status === "approved" && r.finalExitDate) ?? null;

  const [answers, setAnswers] = useState(emptyAnswers);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => ({ ...prev, [id]: undefined }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = Object.fromEntries(
      EXIT_QUESTIONS.filter((q) => !answers[q.id].trim()).map((q) => [q.id, "Please answer this question"]),
    );
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setError("Every question must have a response.");
      return;
    }

    setSubmitting(true);
    try {
      // TODO: integrate POST /api/user/responses
      throw new Error("Exit questionnaire API is not integrated yet");
    } catch (err) {
      // 409 means it was already submitted earlier
      if (err?.response?.status === 409) setSubmitted(true);
      else setError(err?.response?.data?.message || err?.message || "Failed to submit exit questionnaire");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ExitQuestionnairePage
      loading={loading}
      resignation={resignation}
      questions={EXIT_QUESTIONS}
      answers={answers}
      answeredCount={EXIT_QUESTIONS.filter((q) => answers[q.id].trim()).length}
      fieldErrors={fieldErrors}
      error={error}
      submitting={submitting}
      submitted={submitted}
      onAnswer={handleAnswer}
      onSubmit={handleSubmit}
    />
  );
}
