-- ------------------------------
-- Seed Users
-- ------------------------------
INSERT INTO users (name, nickname, email, picture)
VALUES
  ('Test User 1', 'testuser1', 'test1@example.com', 'https://i.pravatar.cc/150?img=1'),
  ('Test User 2', 'testuser2', 'test2@example.com', 'https://i.pravatar.cc/150?img=2');

-- ------------------------------
-- Seed Categories
-- ------------------------------
INSERT INTO categories (name)
VALUES
  ('Electronics'),
  ('Books'),
  ('Clothing'),
  ('Home & Kitchen'),
  ('Sports & Outdoors');

-- ------------------------------
-- Seed Products
-- ------------------------------
INSERT INTO products (title, description, price, category_id)
VALUES
  ('Smartphone', 'Latest model smartphone', 499.99, 1),
  ('Desk Lamp', 'LED desk lamp with adjustable brightness', 29.99, 4),
  ('T-Shirt', 'Comfortable cotton t-shirt', 19.99, 3),
  ('Laptop', 'Portable laptop for work and study', 899.99, 1);