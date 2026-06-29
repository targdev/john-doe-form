import databasePool from "../db/connection";
import { Customer } from "../types/customer";

type ListCustomersSuccess = {
  success: true;
  customers: Customer[];
};

type ListCustomersFailure = {
  success: false;
  error: string;
};

type ListCustomersResult = ListCustomersSuccess | ListCustomersFailure;

const ListCustomersAgent = {
  async run(): Promise<ListCustomersResult> {
    const query = `
      SELECT
        id,
        full_name   AS "fullName",
        cpf,
        email,
        favorite_color AS "favoriteColor",
        observations,
        created_at  AS "createdAt"
      FROM customers
      ORDER BY created_at DESC
    `;

    try {
      const { rows } = await databasePool.query(query);
      return { success: true, customers: rows };
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, error: error.message };
      }
      return { success: false, error: "Erro desconhecido ao listar clientes" };
    }
  },
};

export default ListCustomersAgent;
