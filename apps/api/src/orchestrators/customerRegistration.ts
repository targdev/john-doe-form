import ValidationAgent from "../agents/validationAgent";
import DuplicateCheckAgent from "../agents/duplicateCheckAgent";
import PersistenceAgent from "../agents/persistenceAgent";

type OrchestrationSuccess = {
  ok: true;
  customerId: number;
};

type OrchestrationFailure = {
  ok: false;
  error: string | Record<string, string[]>;
};

type OrchestrationResult = OrchestrationSuccess | OrchestrationFailure;

async function customerRegistrationOrchestrator(
  rawFormData: unknown,
): Promise<OrchestrationResult> {
  const validationResult = await ValidationAgent.run(rawFormData);
  if (!validationResult.success) {
    return { ok: false, error: validationResult.error };
  }

  const duplicateResult = await DuplicateCheckAgent.run(
    validationResult.data.cpf,
  );
  if (duplicateResult.isDuplicate) {
    return { ok: false, error: "CPF já cadastrado" };
  }

  const persistenceResult = await PersistenceAgent.run(validationResult.data);
  if (!persistenceResult.success) {
    return { ok: false, error: persistenceResult.error };
  }

  return { ok: true, customerId: persistenceResult.id };
}

export default customerRegistrationOrchestrator;
