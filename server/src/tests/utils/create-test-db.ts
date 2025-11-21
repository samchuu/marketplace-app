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
      name TEXT NOT NULL,
      parent_id INT REFERENCES categories(id)
    );
    
    CREATE TABLE products (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      price NUMERIC NOT NULL,
      category_id INT REFERENCES categories(id),
      created_at TIMESTAMP DEFAULT now()
    );
    
    INSERT INTO users (name, email, picture, nickname)
    VALUES ('User One', 'user1@test.com', 'pic.png', 'user1');
    
    INSERT INTO categories (id, name, parent_id) VALUES
        (1, 'Electronics', NULL),
            (2, 'Computers', 1),
            (3, 'Laptops', 2),
            (4, 'Desktops', 2),
            (5, 'Tablets', 2),
            (6, 'Phones', 1),
            (7, 'Audio', 1),
        (8, 'Fashion', NULL),
            (9, 'Clothing', 8),
            (10, 'Shoes', 8),
            (11, 'Accessories', 8);

    INSERT INTO products (title, description, price, category_id) VALUES
    ('MacBook Pro 2021', 'Apple laptop with M1 chip', 1200, 3),
    ('Dell XPS 13', 'Compact Windows laptop', 950, 3),
    ('iPhone 14', 'Latest Apple iPhone', 999, 6),
    ('Bose Headphones', 'Noise-cancelling headphones', 250, 7);
`)

  const backup = db.backup()
  const { Pool } = db.adapters.createPg()
  const pool = new Pool()

  return { db, pool, backup }
}
