CREATE TABLE IF NOT EXISTS cars (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INT,
  price NUMERIC(12,2),
  msrp NUMERIC(12,2),
  fuel TEXT,
  color TEXT,
  status TEXT DEFAULT 'available',
  badge TEXT,
  zero_to_sixty TEXT,
  rpm TEXT,
  hp TEXT,
  image_url TEXT,
  model_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
