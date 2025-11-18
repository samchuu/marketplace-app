CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  picture TEXT
  nickname TEXT,
);

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title TEXT UNIQUE,
  description TEXT,
  price NUMERIC,
  category_id INT REFERENCES categories(id),
  created_at TIMESTAMP DEFAULT now()
);