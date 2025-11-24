-- ------------------------------
-- Seed Users
-- ------------------------------
INSERT INTO users (auth0_id, name, nickname, email, picture, created_at)
VALUES
  ('auth0|testuser1', 'Test User 1', 'testuser1', 'test1@example.com', 'https://i.pravatar.cc/150?img=1', NOW()),
  ('auth0|testuser2', 'Test User 2', 'testuser2', 'test2@example.com', 'https://i.pravatar.cc/150?img=2', NOW());

-- ------------------------------
-- Seed Categories
-- ------------------------------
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
    (11, 'Accessories', 8),
  (12, 'Sports & Leisure', NULL),
    (13, 'Bicycles', 12),
    (14, 'Fitness', 12),
    (15, 'Camping', 12),
  (16, 'Home & Garden', NULL),
    (17, 'Furniture', 16),
    (18, 'Decor', 16),
    (19, 'Kitchen', 16),
  (20, 'Toys & Kids', NULL),
    (21, 'Toys', 20),
    (22, 'Baby', 20),
    (23, 'Kids Clothing', 20),
  (24, 'Books & Media', NULL),
    (25, 'Books', 24),
    (26, 'Music', 24),
    (27, 'Movies & Series', 24);

-- Reset sequence after explicit IDs
SELECT setval('categories_id_seq', 27);

-- ------------------------------
-- Seed Products
-- ------------------------------
INSERT INTO products (title, description, price, category_id, user_id) VALUES
-- Electronics (user 1)
('MacBook Pro 2021', 'Apple laptop with M1 chip', 1200, 3, 1),
('Dell XPS 13', 'Compact Windows laptop', 950, 3, 1),
('iPhone 14', 'Latest Apple iPhone', 999, 6, 1),
('Bose Headphones', 'Noise-cancelling headphones', 250, 7, 1),

-- Fashion (user 2)
('Men T-Shirt', 'Cotton t-shirt', 25, 9, 2),
('Nike Air Max', 'Running shoes', 150, 10, 2),
('Leather Belt', 'Genuine leather', 45, 11, 2),

-- Sports & Leisure (user 1)
('Road Bike', 'Lightweight bicycle', 600, 13, 1),
('Yoga Mat', 'Eco-friendly yoga mat', 40, 14, 1),
('Camping Tent', '2-person tent', 120, 15, 1),

-- Home & Garden (user 2)
('Sofa Set', '3-piece living room set', 800, 17, 2),
('Wall Art', 'Decorative painting', 60, 18, 2),
('Blender', 'High-speed blender', 70, 19, 2),

-- Toys & Kids (user 1)
('Lego Set', 'Creative building blocks', 50, 21, 1),
('Baby Stroller', 'Foldable stroller', 180, 22, 1),
('Kids Jeans', 'Denim jeans for kids', 30, 23, 1),

-- Books & Media (user 2)
('The Hobbit', 'Fantasy novel by J.R.R. Tolkien', 15, 25, 2),
('Vinyl Album', 'Classic rock music album', 30, 26, 2),
('Inception Blu-ray', 'Sci-fi movie', 20, 27, 2);