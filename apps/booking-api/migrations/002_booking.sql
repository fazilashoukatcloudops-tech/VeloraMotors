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
CREATE TABLE IF NOT EXISTS test_drives (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  car_slug TEXT NOT NULL,
  showroom TEXT NOT NULL,
  slot TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (car_slug, slot)
);
CREATE TABLE IF NOT EXISTS reservations (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  car_slug TEXT NOT NULL,
  token_amount NUMERIC(12,2) NOT NULL,
  status TEXT DEFAULT 'reserved',
  reference TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
