-- ------------------------------
-- Users
-- ------------------------------
INSERT INTO users (auth0_id, name, nickname, email, picture)
VALUES
  ('auth0|1', 'Test User 1', 'testuser1', 'test1@example.com', 'https://i.pravatar.cc/150?img=1'),
  ('auth0|2', 'Test User 2', 'testuser2', 'test2@example.com', 'https://i.pravatar.cc/150?img=2');

-- ------------------------------
-- Categories
-- ------------------------------
INSERT INTO categories (name)
VALUES
  ('Electronics'),
  ('Books'),
  ('Clothing'),
  ('Home & Kitchen'),
  ('Sports & Outdoors');
  
-- ------------------------------
-- Products
-- ------------------------------
INSERT INTO products (title, description, price, auth0_id, category_id, image_urls)
VALUES
  ('Smartphone', 'Latest model smartphone', 499.99, 'auth0|1', 1, '["https://example.com/smartphone.jpg"]'),
  ('Desk Lamp', 'LED desk lamp with adjustable brightness', 29.99, 'auth0|2', 4, '["https://example.com/desklamp.jpg"]'),
  ('T-Shirt', 'Comfortable cotton t-shirt', 19.99, 'auth0|1', 3, '["https://example.com/tshirt.jpg"]'),
  ('Laptop', 'Portable laptop for work and study', 899.99, 'auth0|2', 1, '["https://example.com/laptop.jpg"]')
