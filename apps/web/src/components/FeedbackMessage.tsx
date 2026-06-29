import type { FormFeedback } from "../types/customer";

type FeedbackMessageProps = {
  feedback: FormFeedback;
};

function FeedbackMessage({ feedback }: FeedbackMessageProps) {
  if (feedback.status === "idle") {
    return null;
  }

  const isSuccess = feedback.status === "success";

  const containerStyle = {
    padding: "0.875rem 1rem",
    borderRadius: "8px",
    marginBottom: "1.25rem",
    backgroundColor: isSuccess ? "#052e16" : "#2d0a0a",
    border: `1px solid ${isSuccess ? "#166534" : "#7f1d1d"}`,
    color: isSuccess ? "#4ade80" : "#f87171",
    fontSize: "0.875rem",
    fontWeight: 500,
  };

  return (
    <div role="alert" style={containerStyle}>
      {feedback.message}
    </div>
  );
}

export default FeedbackMessage;
