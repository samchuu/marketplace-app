CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  auth0_id TEXT UNIQUE,
  name TEXT,
  email TEXT,
  picture TEXT,
  nickname TEXT
);

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name TEXT
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title TEXT,
  description TEXT,
  price NUMERIC,
  auth0_id TEXT REFERENCES users(auth0_id),
  category_id INT REFERENCES categories(id),
  image_urls JSONB,
  created_at TIMESTAMP DEFAULT now()
);
