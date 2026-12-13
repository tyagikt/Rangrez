-- Rangrez Atelier — Supabase Schema for Order Management
-- Project ID: nuevqoxmgvfsbirmuaxh
-- Run this SQL once in your Supabase Dashboard -> SQL Editor.

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  tracking_number TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  occasion_date DATE,
  special_notes TEXT DEFAULT '',
  payment_method TEXT NOT NULL CHECK (payment_method IN ('upi', 'card', 'cod')),
  total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount >= 0),
  status TEXT NOT NULL DEFAULT 'In Weaver Workshop',
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price >= 0),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  selected_blouse_style TEXT,
  blouse_size TEXT,
  gift_wrap BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON public.orders (order_number);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items (order_id);

-- Security: Enable Row Level Security so public keys cannot read customer PII.
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Allow insert-only submissions if using the anon key on the server;
-- SELECT/UPDATE/DELETE remain restricted to the Supabase Dashboard and service_role key.
DROP POLICY IF EXISTS "Allow order insert" ON public.orders;
CREATE POLICY "Allow order insert"
  ON public.orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow order_items insert" ON public.order_items;
CREATE POLICY "Allow order_items insert"
  ON public.order_items
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
