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
  image_keys JSONB NOT NULL DEFAULT '[]'::jsonb,
  condition TEXT NOT NULL,
  brand TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'available',
  sold_to_auth0_id TEXT REFERENCES users(auth0_id)
);

CREATE TABLE user_favorites (
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, product_id)
);

CREATE TABLE conversations (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT NOT NULL,
  buyer_auth0_id TEXT NOT NULL,
  seller_auth0_id TEXT NOT NULL,
  last_message_at TIMESTAMP NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT conversations_unique_pair
    UNIQUE (product_id, buyer_auth0_id, seller_auth0_id),
  CONSTRAINT fk_conversations_product
    FOREIGN KEY (product_id)
    REFERENCES products(id)
    ON DELETE CASCADE
);

CREATE TABLE messages (
  id BIGSERIAL PRIMARY KEY,
  conversation_id BIGINT NOT NULL,
  sender_auth0_id TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  read_at TIMESTAMP, 
  CONSTRAINT fk_messages_conversation
    FOREIGN KEY (conversation_id)
    REFERENCES conversations(id)
    ON DELETE CASCADE
);
