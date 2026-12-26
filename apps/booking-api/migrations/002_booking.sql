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
