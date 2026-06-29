CREATE TABLE IF NOT EXISTS customers (
  id             SERIAL PRIMARY KEY,
  full_name      VARCHAR(255)  NOT NULL,
  cpf            CHAR(11)      NOT NULL UNIQUE,
  email          VARCHAR(255)  NOT NULL,
  favorite_color VARCHAR(50)   NOT NULL,
  observations   TEXT,
  created_at     TIMESTAMP     DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_customers_cpf ON customers(cpf);