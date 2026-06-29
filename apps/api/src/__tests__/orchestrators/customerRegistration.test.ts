import customerRegistrationOrchestrator from "../../orchestrators/customerRegistration";
import ValidationAgent from "../../agents/validationAgent";
import DuplicateCheckAgent from "../../agents/duplicateCheckAgent";
import PersistenceAgent from "../../agents/persistenceAgent";

jest.mock("../../agents/validationAgent");
jest.mock("../../agents/duplicateCheckAgent");
jest.mock("../../agents/persistenceAgent");

const mockedValidationAgent = ValidationAgent as jest.Mocked<
  typeof ValidationAgent
>;
const mockedDuplicateCheckAgent = DuplicateCheckAgent as jest.Mocked<
  typeof DuplicateCheckAgent
>;
const mockedPersistenceAgent = PersistenceAgent as jest.Mocked<
  typeof PersistenceAgent
>;

const validCustomerData = {
  fullName: "João da Silva",
  cpf: "12345678901",
  email: "joao@email.com",
  favoriteColor: "azul" as const,
  observations: "Cliente VIP",
};

describe("customerRegistrationOrchestrator", () => {
  describe("quando o fluxo completo é bem sucedido", () => {
    it("deve retornar ok true com o customerId", async () => {
      mockedValidationAgent.run.mockResolvedValueOnce({
        success: true,
        data: validCustomerData,
      });
      mockedDuplicateCheckAgent.run.mockResolvedValueOnce({
        isDuplicate: false,
      });
      mockedPersistenceAgent.run.mockResolvedValueOnce({
        success: true,
        id: 1,
      });

      const result = await customerRegistrationOrchestrator(validCustomerData);

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.customerId).toBe(1);
      }
    });
  });

  describe("quando a validação falha", () => {
    it("deve retornar ok false sem chamar os outros agentes", async () => {
      mockedValidationAgent.run.mockResolvedValueOnce({
        success: false,
        error: { fullName: ["Nome inválido"] },
      });

      const result = await customerRegistrationOrchestrator({});

      expect(result.ok).toBe(false);
      expect(mockedDuplicateCheckAgent.run).not.toHaveBeenCalled();
      expect(mockedPersistenceAgent.run).not.toHaveBeenCalled();
    });
  });

  describe("quando o CPF já existe", () => {
    it("deve retornar ok false sem chamar o agente de persistência", async () => {
      mockedValidationAgent.run.mockResolvedValueOnce({
        success: true,
        data: validCustomerData,
      });
      mockedDuplicateCheckAgent.run.mockResolvedValueOnce({
        isDuplicate: true,
      });

      const result = await customerRegistrationOrchestrator(validCustomerData);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toBe("CPF já cadastrado");
      }
      expect(mockedPersistenceAgent.run).not.toHaveBeenCalled();
    });
  });

  describe("quando a persistência falha", () => {
    it("deve retornar ok false com mensagem de erro", async () => {
      mockedValidationAgent.run.mockResolvedValueOnce({
        success: true,
        data: validCustomerData,
      });
      mockedDuplicateCheckAgent.run.mockResolvedValueOnce({
        isDuplicate: false,
      });
      mockedPersistenceAgent.run.mockResolvedValueOnce({
        success: false,
        error: "Erro ao salvar",
      });

      const result = await customerRegistrationOrchestrator(validCustomerData);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toBe("Erro ao salvar");
      }
    });
  });

  describe("verificação da ordem dos agentes", () => {
    it("deve chamar os agentes na ordem correta", async () => {
      const callOrder: string[] = [];

      mockedValidationAgent.run.mockImplementationOnce(async () => {
        callOrder.push("validation");
        return { success: true, data: validCustomerData };
      });
      mockedDuplicateCheckAgent.run.mockImplementationOnce(async () => {
        callOrder.push("duplicateCheck");
        return { isDuplicate: false };
      });
      mockedPersistenceAgent.run.mockImplementationOnce(async () => {
        callOrder.push("persistence");
        return { success: true, id: 1 };
      });

      await customerRegistrationOrchestrator(validCustomerData);

      expect(callOrder).toEqual([
        "validation",
        "duplicateCheck",
        "persistence",
      ]);
    });
  });
});
