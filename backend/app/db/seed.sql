-- Demo login: demo@techtrek.dev / Password123!
INSERT INTO users (name, email, password_hash) VALUES
  ('Demo User', 'demo@techtrek.dev', '$2b$12$gTP//oeaULTeebabxDuw2eWabGwGRP9guneo6a/Whn1A9/V98rB6e');

INSERT INTO accounts (user_id, name, type, balance) VALUES
  (1, 'Everyday Savings', 'savings', 8450.75),
  (1, 'Bills and Spending', 'current', 2310.20),
  (1, '12-Month Fixed Deposit', 'fixed_deposit', 20000.00);
