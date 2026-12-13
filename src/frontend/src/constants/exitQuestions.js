// The backend stores free-text question/answer pairs, so the question set lives here.
export const EXIT_QUESTIONS = [
  { id: "q1", questionText: "What is the primary reason for leaving the organization?", type: "textarea" },
  { id: "q2", questionText: "How would you rate your overall experience working here?", type: "select", options: ["Excellent", "Good", "Average", "Poor"] },
  { id: "q3", questionText: "How was your relationship with your manager?", type: "select", options: ["Excellent", "Good", "Average", "Poor"] },
  { id: "q4", questionText: "Did you receive adequate support and resources to do your job?", type: "select", options: ["Yes", "Partially", "No"] },
  { id: "q5", questionText: "What did you like most about working here?", type: "textarea" },
  { id: "q6", questionText: "What could the organization improve?", type: "textarea" },
  { id: "q7", questionText: "Would you recommend this organization to others?", type: "select", options: ["Yes", "Maybe", "No"] },
];
