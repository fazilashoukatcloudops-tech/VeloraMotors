CREATE TABLE IF NOT EXISTS cars (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INT,
  price NUMERIC(12,2),
  fuel TEXT,
  color TEXT,
  status TEXT DEFAULT 'available',
  image_url TEXT,
  model_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO cars (slug, brand, model, year, price, fuel, color, status, image_url) VALUES
  ('velora-aurora-s1', 'Velora', 'Aurora S1', 2025, 85000, 'Electric', 'Black', 'available', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200'),
  ('velora-stratos-gt', 'Velora', 'Stratos GT', 2025, 125000, 'Hybrid', 'Gold', 'available', 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200'),
  ('velora-lumen-x', 'Velora', 'Lumen X', 2024, 95000, 'Electric', 'Silver', 'available', 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200')
ON CONFLICT (slug) DO NOTHING;
