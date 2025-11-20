-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  regular_price DECIMAL(10, 2) NOT NULL,
  discount_price DECIMAL(10, 2) NOT NULL,
  image_url TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  sku TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create countries table
CREATE TABLE public.countries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  flag TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.countries ENABLE ROW LEVEL SECURITY;

-- Create policies for public SELECT access
CREATE POLICY "Allow public read access to products"
ON public.products FOR SELECT
TO public
USING (true);

CREATE POLICY "Allow public read access to countries"
ON public.countries FOR SELECT
TO public
USING (true);

-- Insert sample countries data
INSERT INTO public.countries (name, code, flag, whatsapp_number, currency, is_active) VALUES
('United States', 'US', '🇺🇸', '+1234567890', 'USD', true),
('United Kingdom', 'GB', '🇬🇧', '+4412345678', 'GBP', true),
('Germany', 'DE', '🇩🇪', '+4912345678', 'EUR', true),
('Turkey', 'TR', '🇹🇷', '+905123456789', 'TRY', true),
('United Arab Emirates', 'AE', '🇦🇪', '+971501234567', 'AED', true);

-- Insert sample products data (Ovens category)
INSERT INTO public.products (name, description, category, regular_price, discount_price, image_url, stock, sku) VALUES
('Professional Gas Oven', 'High-capacity commercial gas oven with precise temperature control. Perfect for bakeries and restaurants.', 'Ovens', 5999.99, 4799.99, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop', 15, 'OVN-001'),
('Electric Convection Oven', 'Energy-efficient electric convection oven with digital controls and multiple cooking modes.', 'Ovens', 4799.99, 3999.99, 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=800&h=600&fit=crop', 12, 'OVN-002'),
('Pizza Deck Oven', 'Stone deck pizza oven with high temperature capacity. Ideal for authentic pizza cooking.', 'Ovens', 7999.99, 6499.99, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop', 8, 'OVN-003'),
('Rotary Rack Oven', 'Industrial rotary rack oven for high-volume baking. Even heat distribution guaranteed.', 'Ovens', 12999.99, 10999.99, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop', 5, 'OVN-004'),
('Combi Steam Oven', 'Combination steam and convection oven. Professional-grade with programmable settings.', 'Ovens', 8999.99, 7499.99, 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop', 10, 'OVN-005');

-- Insert sample products data (Cooling category)
INSERT INTO public.products (name, description, category, regular_price, discount_price, image_url, stock, sku) VALUES
('Commercial Refrigerator', 'Large capacity commercial refrigerator with digital temperature control and LED lighting.', 'Cooling', 3999.99, 3299.99, 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=600&fit=crop', 20, 'COOL-001'),
('Walk-in Freezer', 'Industrial walk-in freezer with heavy-duty construction. Energy-efficient cooling system.', 'Cooling', 15999.99, 13999.99, 'https://images.unsplash.com/photo-1565183928294-7883e24eb96a?w=800&h=600&fit=crop', 6, 'COOL-002'),
('Display Cooler', 'Glass door display cooler perfect for beverages and packaged goods. LED illuminated interior.', 'Cooling', 2499.99, 1999.99, 'https://images.unsplash.com/photo-1624948465027-6f5b8c89e49f?w=800&h=600&fit=crop', 18, 'COOL-003'),
('Blast Chiller', 'Rapid cooling blast chiller for food safety compliance. Programmable cooling cycles.', 'Cooling', 6999.99, 5799.99, 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop', 9, 'COOL-004'),
('Ice Machine', 'High-output commercial ice machine. Produces 500 lbs of ice daily with built-in storage.', 'Cooling', 4499.99, 3799.99, 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop', 14, 'COOL-005');