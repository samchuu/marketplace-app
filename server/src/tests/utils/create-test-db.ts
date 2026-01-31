import { newDb } from "pg-mem"

export function createTestDb() {
  const db = newDb()

  // Seed data
  db.public.none(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      auth0_id TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      nickname TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      picture TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
        
    CREATE TABLE categories (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      parent_id INT REFERENCES categories(id),
      slug TEXT NOT NULL
    );
    
    CREATE TABLE products (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      price NUMERIC NOT NULL,
      category_id INT REFERENCES categories(id),
      created_by_auth0_id TEXT NOT NULL REFERENCES users(auth0_id),
      created_at TIMESTAMP DEFAULT now(),
      image_keys JSONB DEFAULT '[]'::jsonb,
      brand TEXT NOT NULL DEFAULT '',
      condition TEXT NOT NULL DEFAULT 'New',
      status TEXT NOT NULL DEFAULT 'available',
      sold_to_auth0_id TEXT REFERENCES users(auth0_id)
    );

    CREATE TABLE user_favorites (
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      PRIMARY KEY (user_id, product_id)
    );
    
    INSERT INTO users (auth0_id, name, nickname, email, picture, created_at)
    VALUES 
    ('auth0|testuser1', 'Test User 1', 'testuser1', 'test1@example.com', 'https://i.pravatar.cc/150?img=1', NOW()),
    ('auth0|testuser2', 'Test User 2', 'testuser2', 'test2@example.com', 'https://i.pravatar.cc/150?img=2', NOW());

    
    INSERT INTO categories (id, name, parent_id, slug) VALUES
    (1, 'Electronics', NULL, 'electronics'),
    (2, 'Computers', 1, 'computers'),
    (3, 'Laptops', 2, 'laptops'),
    (4, 'Desktops', 2, 'desktops'),
    (5, 'Tablets', 2, 'tablets'),
    (6, 'Phones', 1, 'phones'),
    (7, 'Audio', 1, 'audio'),
    (8, 'Fashion', NULL, 'fashion'),
    (9, 'Clothing', 8, 'clothing'),
    (10, 'Shoes', 8, 'shoes'),
    (11, 'Accessories', 8, 'accessories');

    INSERT INTO products (title, description, price, category_id, created_by_auth0_id, image_keys, brand, condition) VALUES
    ('MacBook Pro 2021', 'Apple laptop with M1 chip', 1200, 3, 'auth0|testuser1', '["macbook1.jpg", "macbook2.jpg"]'::jsonb, 'Apple', 'New'),
    ('Dell XPS 13', 'Compact Windows laptop', 950, 3, 'auth0|testuser1', '["dell1.jpg"]'::jsonb, 'Dell', 'New'),
    ('iPhone 14', 'Latest Apple iPhone', 999, 6, 'auth0|testuser1', '[]'::jsonb, 'Apple', 'New'),
    ('Bose Headphones', 'Noise-cancelling headphones', 250, 7, 'auth0|testuser1', '[]'::jsonb, 'Bose', 'New');
`)

  const backup = db.backup()
  const { Pool } = db.adapters.createPg()
  const pool = new Pool()

  return { db, pool, backup }
}
