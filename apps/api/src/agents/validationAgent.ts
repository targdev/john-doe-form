import { customerSchema, CustomerInput } from "@john-doe/shared";

type ValidationSuccess = {
  success: true;
  data: CustomerInput;
};

type ValidationFailure = {
  success: false;
  error: Record<string, string[]>;
};

type ValidationResult = ValidationSuccess | ValidationFailure;

const ValidationAgent = {
  async run(rawData: unknown): Promise<ValidationResult> {
    const validationResult = customerSchema.safeParse(rawData);

    if (!validationResult.success) {
      const formattedErrors = validationResult.error.flatten().fieldErrors;
      return { success: false, error: formattedErrors };
    }

    return { success: true, data: validationResult.data };
  },
};

export default ValidationAgent;
