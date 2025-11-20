import { newDb } from "pg-mem"

export function createTestDb() {
  const db = newDb()

  // Seed data
  db.public.none(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      name TEXT,
      email TEXT UNIQUE,
      picture TEXT,
      nickname TEXT
    );
    
    CREATE TABLE categories (
      id SERIAL PRIMARY KEY,
      name TEXT UNIQUE
    );
    
    CREATE TABLE products (
      id SERIAL PRIMARY KEY,
      title TEXT,
      description TEXT,
      price NUMERIC,
      category_id INT REFERENCES categories(id),
      created_at TIMESTAMP DEFAULT now()
    );
    
    INSERT INTO users (name, email, picture, nickname)
    VALUES ('User One', 'user1@test.com', 'pic.png', 'user1');
    
    INSERT INTO categories (name)
    VALUES 
    ('Test Category 1'),
    ('Test Category 2')
    ;

    INSERT INTO products (title, description, price, category_id)
    VALUES
    ('Test Product 1', 'Test Product 1 Description', 499.99, 1),
    ('Test Product 2', 'Test Product 2 Description', 299.99, 2);
  `)

  const backup = db.backup()
  const { Pool } = db.adapters.createPg()
  const pool = new Pool()

  return { db, pool, backup }
}
