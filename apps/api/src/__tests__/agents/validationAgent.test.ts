import ValidationAgent from "../../agents/validationAgent";

const validCustomerData = {
  fullName: "João da Silva",
  cpf: "12345678901",
  email: "joao@email.com",
  favoriteColor: "azul",
  observations: "Cliente VIP",
};

describe("ValidationAgent", () => {
  describe("quando os dados são válidos", () => {
    it("deve retornar success true com os dados validados", async () => {
      const result = await ValidationAgent.run(validCustomerData);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.fullName).toBe("João da Silva");
        expect(result.data.cpf).toBe("12345678901");
        expect(result.data.email).toBe("joao@email.com");
        expect(result.data.favoriteColor).toBe("azul");
      }
    });

    it("deve aceitar cadastro sem observações", async () => {
      const dataWithoutObservations = {
        ...validCustomerData,
        observations: undefined,
      };

      const result = await ValidationAgent.run(dataWithoutObservations);
      expect(result.success).toBe(true);
    });
  });

  describe("quando os dados são inválidos", () => {
    it("deve retornar erro quando nome tem menos de 3 caracteres", async () => {
      const result = await ValidationAgent.run({
        ...validCustomerData,
        fullName: "Jo",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.fullName).toBeDefined();
      }
    });

    it("deve retornar erro quando CPF tem menos de 11 dígitos", async () => {
      const result = await ValidationAgent.run({
        ...validCustomerData,
        cpf: "123",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.cpf).toBeDefined();
      }
    });

    it("deve retornar erro quando CPF contém letras", async () => {
      const result = await ValidationAgent.run({
        ...validCustomerData,
        cpf: "1234567890A",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.cpf).toBeDefined();
      }
    });

    it("deve retornar erro quando email é inválido", async () => {
      const result = await ValidationAgent.run({
        ...validCustomerData,
        email: "emailinvalido",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.email).toBeDefined();
      }
    });

    it("deve retornar erro quando cor não é do arco-íris", async () => {
      const result = await ValidationAgent.run({
        ...validCustomerData,
        favoriteColor: "rosa",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.favoriteColor).toBeDefined();
      }
    });

    it("deve retornar erro quando dados estão vazios", async () => {
      const result = await ValidationAgent.run({});

      expect(result.success).toBe(false);
    });

    it("deve retornar erro quando recebe dados nulos", async () => {
      const result = await ValidationAgent.run(null);

      expect(result.success).toBe(false);
    });
  });
});
