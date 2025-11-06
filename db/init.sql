CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  balance numeric(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action varchar(16) NOT NULL,
  amount numeric(12,2) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO users (id, balance)
VALUES (1, 1000.00)
ON CONFLICT (id) DO UPDATE SET balance = EXCLUDED.balance;
