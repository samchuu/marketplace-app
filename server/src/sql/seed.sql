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
    (11, 'Accessories', 8, 'accessories'),
  (12, 'Sports & Leisure', NULL, 'sports-and-leisure'),
    (13, 'Bicycles', 12, 'bicycles'),
    (14, 'Fitness', 12, 'fitness'),
    (15, 'Camping', 12, 'camping'),
  (16, 'Home & Garden', NULL, 'home-and-garden'),
    (17, 'Furniture', 16, 'furniture'),
    (18, 'Decor', 16, 'decor'),
    (19, 'Kitchen', 16, 'kitchen'),
  (20, 'Toys & Kids', NULL, 'toys-and-kids'),
    (21, 'Toys', 20, 'toys'),
    (22, 'Baby', 20, 'baby'),
    (23, 'Kids Clothing', 20, 'kids-clothing'),
  (24, 'Books & Media', NULL, 'books-and-media'),
    (25, 'Books', 24, 'books'),
    (26, 'Music', 24, 'music'),
    (27, 'Movies & Series', 24, 'movies-and-series');

-- Reset sequence after explicit IDs
SELECT setval('categories_id_seq', 27);


-- ------------------------------
-- Seed Products
-- ------------------------------
INSERT INTO products (title, description, price, category_id, created_by_auth0_id) VALUES
-- Electronics (user 1)
('MacBook Pro 2021', 'Apple laptop with M1 chip', 1200, 3, 'auth0|testuser1'),
('Dell XPS 13', 'Compact Windows laptop', 950, 3, 'auth0|testuser1'),
('iPhone 14', 'Latest Apple iPhone', 999, 6, 'auth0|testuser1'),
('Bose Headphones', 'Noise-cancelling headphones', 250, 7, 'auth0|testuser1'),

-- Fashion (user 2)
('Men T-Shirt', 'Cotton t-shirt', 25, 9, 'auth0|testuser2'),
('Nike Air Max', 'Running shoes', 150, 10, 'auth0|testuser2'),
('Leather Belt', 'Genuine leather', 45, 11, 'auth0|testuser2'),

-- Sports & Leisure (user 1)
('Road Bike', 'Lightweight bicycle', 600, 13, 'auth0|testuser1'),
('Yoga Mat', 'Eco-friendly yoga mat', 40, 14, 'auth0|testuser1'),
('Camping Tent', '2-person tent', 120, 15, 'auth0|testuser1'),

-- Home & Garden (user 2)
('Sofa Set', '3-piece living room set', 800, 17, 'auth0|testuser2'),
('Wall Art', 'Decorative painting', 60, 18, 'auth0|testuser2'),
('Blender', 'High-speed blender', 70, 19, 'auth0|testuser2'),

-- Toys & Kids (user 1)
('Lego Set', 'Creative building blocks', 50, 21, 'auth0|testuser1'),
('Baby Stroller', 'Foldable stroller', 180, 22, 'auth0|testuser1'),
('Kids Jeans', 'Denim jeans for kids', 30, 23, 'auth0|testuser1'),

-- Books & Media (user 2)
('The Hobbit', 'Fantasy novel by J.R.R. Tolkien', 15, 25, 'auth0|testuser2'),
('Vinyl Album', 'Classic rock music album', 30, 26, 'auth0|testuser2'),
('Inception Blu-ray', 'Sci-fi movie', 20, 27, 'auth0|testuser2');
