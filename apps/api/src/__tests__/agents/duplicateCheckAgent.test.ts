import DuplicateCheckAgent from "../../agents/duplicateCheckAgent";
import databasePool from "../../db/connection";

jest.mock("../../db/connection", () => ({
  query: jest.fn(),
}));

const mockedQuery = databasePool.query as unknown as jest.Mock;

describe("DuplicateCheckAgent", () => {
  describe("quando o CPF já existe no banco", () => {
    it("deve retornar isDuplicate true", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [{ id: 1 }] });

      const result = await DuplicateCheckAgent.run("12345678901");
      expect(result.isDuplicate).toBe(true);
    });
  });

  describe("quando o CPF não existe no banco", () => {
    it("deve retornar isDuplicate false", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] });

      const result = await DuplicateCheckAgent.run("12345678901");
      expect(result.isDuplicate).toBe(false);
    });
  });

  describe("verificações da query", () => {
    it("deve chamar o banco com o CPF correto", async () => {
      mockedQuery.mockResolvedValueOnce({ rows: [] });

      await DuplicateCheckAgent.run("98765432100");

      expect(mockedQuery).toHaveBeenCalledWith(
        "SELECT id FROM customers WHERE cpf = $1 LIMIT 1",
        ["98765432100"],
      );
    });
  });
});
