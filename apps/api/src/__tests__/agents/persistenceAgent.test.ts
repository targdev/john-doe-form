import PersistenceAgent from "../../agents/persistenceAgent";
import databasePool from "../../db/connection";
import { CustomerInput } from "@john-doe/shared";

jest.mock("../../db/connection", () => ({
  query: jest.fn(),
}));

const mockedQuery = databasePool.query as unknown as jest.Mock;

const validCustomerData: CustomerInput = {
  fullName: "João da Silva",
  cpf: "12345678901",
  email: "joao@email.com",
  favoriteColor: "azul",
  observations: "Cliente VIP",
};

describe("PersistenceAgent", () => {
  describe("quando os dados são válidos", () => {
    it("deve retornar success true com o id gerado", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [{ id: 1 }] });

      const result = await PersistenceAgent.run(validCustomerData);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.id).toBe(1);
      }
    });

    it("deve chamar o banco com os valores corretos", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [{ id: 2 }] });

      await PersistenceAgent.run(validCustomerData);

      expect(mockedQuery).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO customers"),
        [
          validCustomerData.fullName,
          validCustomerData.cpf,
          validCustomerData.email,
          validCustomerData.favoriteColor,
          validCustomerData.observations,
        ],
      );
    });

    it("deve salvar null quando observations é undefined", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [{ id: 3 }] });

      const dataWithoutObservations: CustomerInput = {
        ...validCustomerData,
        observations: undefined,
      };

      await PersistenceAgent.run(dataWithoutObservations);

      expect(mockedQuery).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO customers"),
        [
          validCustomerData.fullName,
          validCustomerData.cpf,
          validCustomerData.email,
          validCustomerData.favoriteColor,
          null,
        ],
      );
    });
  });

  describe("quando o banco retorna erro", () => {
    it("deve retornar success false com mensagem de erro", async () => {
      mockedQuery.mockRejectedValueOnce(new Error("Erro de conexão"));

      const result = await PersistenceAgent.run(validCustomerData);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe("Erro de conexão");
      }
    });

    it("deve retornar erro genérico quando erro não é instância de Error", async () => {
      mockedQuery.mockRejectedValueOnce("erro desconhecido");

      const result = await PersistenceAgent.run(validCustomerData);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe("Erro desconhecido ao salvar cadastro");
      }
    });
  });
});
