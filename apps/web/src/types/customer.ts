export type FeedbackStatus = "success" | "error" | "idle";

export type FormFeedback = {
  status: FeedbackStatus;
  message: string;
};

export type CustomerFormData = {
  fullName: string;
  cpf: string;
  email: string;
  favoriteColor: string;
  observations?: string;
};

export type Customer = {
  id: number;
  fullName: string;
  cpf: string;
  email: string;
  favoriteColor: string;
  observations?: string;
  createdAt: string;
};

export type FieldErrors = Record<string, string[]>;
