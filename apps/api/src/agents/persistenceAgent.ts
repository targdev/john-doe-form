import databasePool from "../db/connection";
import { CustomerInput } from "@john-doe/shared";

type PersistenceSuccess = {
  success: true;
  id: number;
};

type PersistenceFailure = {
  success: false;
  error: string;
};

type PersistenceResult = PersistenceSuccess | PersistenceFailure;

const PersistenceAgent = {
  async run(customerData: CustomerInput): Promise<PersistenceResult> {
    const query = `
      INSERT INTO customers
        (full_name, cpf, email, favorite_color, observations)
      VALUES
        ($1, $2, $3, $4, $5)
      RETURNING id
    `;

    const queryValues = [
      customerData.fullName, //1
      customerData.cpf, //2
      customerData.email, //3
      customerData.favoriteColor, //4
      customerData.observations ?? null, //5
    ];

    try {
      const { rows } = await databasePool.query(query, queryValues);
      return { success: true, id: rows[0].id };
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, error: error.message };
      }
      return { success: false, error: "Erro desconhecido ao salvar cadastro" };
    }
  },
};

export default PersistenceAgent;
