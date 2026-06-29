import ListCustomersAgent from "../../agents/listCustomersAgent";
import databasePool from "../../db/connection";

jest.mock("../../db/connection", () => ({
  query: jest.fn(),
}));

const mockedQuery = databasePool.query as unknown as jest.Mock;

const mockedCustomerList = [
  {
    id: 1,
    fullName: "João da Silva",
    cpf: "12345678901",
    email: "joao@email.com",
    favoriteColor: "azul",
    observations: "Cliente VIP",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: 2,
    fullName: "Maria Souza",
    cpf: "98765432100",
    email: "maria@email.com",
    favoriteColor: "verde",
    observations: undefined,
    createdAt: "2024-01-02T00:00:00.000Z",
  },
];

describe("ListCustomersAgent", () => {
  describe("quando a busca é bem sucedida", () => {
    it("deve retornar success true com a lista de clientes", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: mockedCustomerList });

      const result = await ListCustomersAgent.run();

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.customers).toHaveLength(2);
        expect(result.customers[0].fullName).toBe("João da Silva");
        expect(result.customers[1].fullName).toBe("Maria Souza");
      }
    });

    it("deve retornar lista vazia quando não há clientes", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] });

      const result = await ListCustomersAgent.run();

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.customers).toHaveLength(0);
      }
    });
  });

  describe("quando o banco retorna erro", () => {
    it("deve retornar success false com mensagem de erro", async () => {
      mockedQuery.mockRejectedValueOnce(new Error("Erro de conexão"));

      const result = await ListCustomersAgent.run();

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe("Erro de conexão");
      }
    });

    it("deve retornar erro genérico quando erro não é instância de Error", async () => {
      mockedQuery.mockRejectedValueOnce("erro desconhecido");

      const result = await ListCustomersAgent.run();

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe("Erro desconhecido ao listar clientes");
      }
    });
  });
});
