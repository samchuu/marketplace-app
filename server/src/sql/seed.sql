-- ------------------------------
-- Seed Users
-- ------------------------------
INSERT INTO users (auth0_id, name, nickname, email, picture, created_at)
VALUES
  ('auth0|testuser1', 'Test User 1', 'testuser1', 'test1@example.com', 'https://i.pravatar.cc/150?img=1', NOW()),
  ('auth0|testuser2', 'Test User 2', 'testuser2', 'test2@example.com', 'https://i.pravatar.cc/150?img=2', NOW());

-- Reset users sequence
SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));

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

-- Reset categories sequence
SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));

-- ------------------------------
-- Seed Products
-- ------------------------------
INSERT INTO products (id, title, description, price, category_id, created_by_auth0_id, image_keys, condition, brand, created_at, status, sold_to_auth0_id) VALUES
-- Electronics (user 1)
(1, 'MacBook Pro 2021', 'Apple laptop with M1 chip', 1200, 3, 'auth0|testuser1', '["b363bd8c-565f-4783-bae5-8c9b6d2044ba.jpeg"]'::jsonb, 'Like New', 'Apple', NOW(), 'available', NULL),
(2, 'Dell XPS 13', 'Compact Windows laptop', 950, 3, 'auth0|testuser1', '["92d145be-52e3-481e-9ed2-757f330f396d.jpeg"]'::jsonb, 'Used', 'Dell', NOW(), 'available', NULL),
(3, 'iPhone 14', 'Latest Apple iPhone', 999, 6, 'auth0|testuser1', '["941a223f-213a-45b9-9a01-558d92b50336.jpeg", "caa55cea-25d2-448e-a08e-4b1f1622d94b.jpeg", "6e4b090b-a4da-4d3f-abf2-58596ec1e870.jpeg"]'::jsonb, 'Used', 'Apple', NOW(), 'available', NULL),
(4, 'Bose Headphones', 'Noise-cancelling headphones', 250, 7, 'auth0|testuser1', '["b8d63892-43f7-4dc2-881d-01fda13c2bcd.jpeg"]'::jsonb, 'Like New', 'Bose', NOW(), 'available', NULL),

-- Fashion (user 2)
(5, 'Men T-Shirt', 'Cotton t-shirt', 25, 9, 'auth0|testuser2', '["0babe61c-f5d5-4fe0-b1d6-cecbc408020e.jpeg"]'::jsonb, 'Unopened', 'Generic Brand', NOW(), 'available', NULL),
(6, 'Nike Air Max', 'Running shoes', 150, 10, 'auth0|testuser2', '["a9ba54cb-243a-41d6-99e1-701c010e684e.jpeg"]'::jsonb, 'New', 'Nike', NOW(), 'available', NULL),
(7, 'Leather Belt', 'Genuine leather', 45, 11, 'auth0|testuser2', '["177771f2-7d94-4720-a51e-fa0766a002bf.jpeg"]'::jsonb, 'Used', 'Generic Brand', NOW(), 'available', NULL),

-- Sports & Leisure (user 1)
(8, 'Road Bike', 'Lightweight bicycle', 600, 13, 'auth0|testuser1', '["3579cd1a-8b05-43e8-96cf-1d20bfa34fa9.jpeg"]'::jsonb, 'Used', 'DT', NOW(), 'available', NULL),
(9, 'Yoga Mat', 'Eco-friendly yoga mat', 40, 14, 'auth0|testuser1', '["7c199e62-4404-444b-a183-16e90b2083ca.jpeg"]'::jsonb, 'New', 'Generic Brand', NOW(), 'available', NULL),
(10, 'Camping Tent', '2-person tent', 120, 15, 'auth0|testuser1', '["07033423-2faa-4668-9a06-2bf78706292f.jpeg"]'::jsonb, 'Used', 'Unknown', NOW(), 'available', NULL),

-- Home & Garden (user 2)
(11, 'Sofa Set', '3-piece living room set', 800, 17, 'auth0|testuser2', '["1b88aaec-858f-4352-bf4a-2cb975cd467f.jpeg"]'::jsonb, 'Used', 'Generic Brand', NOW(), 'available', NULL),
(12, 'Wall Art', 'Decorative painting', 60, 18, 'auth0|testuser2', '["ddff312b-c09b-4b67-9397-2b21ce29db58.jpeg"]'::jsonb, 'Like New', 'Generic Brand', NOW(), 'available', NULL),
(13, 'Blender', 'High-speed blender', 70, 19, 'auth0|testuser2', '["5d454284-bf3f-46e4-9252-06f77173fec2.jpeg"]'::jsonb, 'Used', 'Generic Brand', NOW(), 'available', NULL),

-- Toys & Kids (user 1)
(14, 'Lego Set', 'Creative building blocks', 50, 21, 'auth0|testuser1', '["7490ce4e-33b5-4074-bae1-79eb51a15edf.jpeg"]'::jsonb, 'Unopened', 'Lego', NOW(), 'available', NULL),
(15, 'Baby Stroller', 'Foldable stroller', 180, 22, 'auth0|testuser1', '["e79a8f9c-ee81-4099-926b-988723445886.jpeg"]'::jsonb, 'Like New', 'Generic Brand', NOW(), 'available', NULL),
(16, 'Kids Jeans', 'Denim jeans for kids', 30, 23, 'auth0|testuser1', '["92d55abe-352d-4977-991e-f7dd32f50526.jpeg"]'::jsonb, 'Used', 'Generic Brand', NOW(), 'available', NULL),

-- Books & Media (user 2)
(17, 'Vinyl Album', 'Classic rock music album', 30, 26, 'auth0|testuser2', '["76df09ee-136c-49c1-8192-0fdebb016625.jpeg"]'::jsonb, 'Used', 'Generic Brand', NOW(), 'available', NULL),
(18, 'Inception Blu-ray', 'Sci-fi movie', 20, 27, 'auth0|testuser2', '["00a4cfdb-b6f0-45aa-9fd2-970e055be511.jpeg"]'::jsonb, 'New', 'Generic Brand', NOW(), 'available', NULL);

-- Reset products sequence
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));
