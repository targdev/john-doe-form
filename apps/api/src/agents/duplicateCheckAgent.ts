import databasePool from "../db/connection";

type DuplicateCheckResult = {
  isDuplicate: boolean;
};

const DuplicateCheckAgent = {
  async run(cpf: string): Promise<DuplicateCheckResult> {
    const query = "SELECT id FROM customers WHERE cpf = $1 LIMIT 1";
    const { rows } = await databasePool.query(query, [cpf]);

    return { isDuplicate: rows.length > 0 };
  },
};

export default DuplicateCheckAgent;
