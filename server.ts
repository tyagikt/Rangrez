import 'dotenv/config';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_SUPABASE_URL = 'https://nuevqoxmgvfsbirmuaxh.supabase.co';
const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_PAYMENT_METHODS = new Set(['upi', 'card', 'cod']);

interface OrderItemInput {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  selectedBlouseStyle?: string;
  blouseSize?: string;
  giftWrap?: boolean;
}

interface ValidatedOrderPayload {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  occasionDate: string | null;
  specialNotes: string;
  paymentMethod: 'upi' | 'card' | 'cod';
  items: OrderItemInput[];
  totalAmount: number;
}

function getSupabaseClient(): { client: SupabaseClient | null; configError?: string } {
  const rawUrl = (process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL).trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_KEY ||
    ''
  ).trim();

  if (!key || key === 'MY_SUPABASE_SERVICE_ROLE_KEY' || key === 'MY_SUPABASE_ANON_KEY') {
    return {
      client: null,
      configError:
        'Supabase API key is not configured. Please add SUPABASE_SERVICE_ROLE_KEY in AI Studio Secrets.',
    };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return {
      client: null,
      configError: 'Invalid SUPABASE_URL configuration.',
    };
  }

  if (parsedUrl.protocol !== 'https:') {
    return {
      client: null,
      configError: 'SUPABASE_URL must use HTTPS.',
    };
  }

  const client = createClient(parsedUrl.toString(), key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return { client };
}

function asTrimmedString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function validateOrderPayload(body: unknown): { data?: ValidatedOrderPayload; error?: string } {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid order payload.' };
  }

  const payload = body as Record<string, unknown>;

  const fullName = asTrimmedString(payload.fullName, 150);
  if (!fullName || fullName.length < 2) {
    return { error: 'Please provide a valid patron full name.' };
  }

  const phone = asTrimmedString(payload.phone, 25);
  if (!phone || !/^[+\d\s\-()]{7,25}$/.test(phone)) {
    return { error: 'Please provide a valid phone number.' };
  }

  const email = asTrimmedString(payload.email, 254).toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please provide a valid email address.' };
  }

  const address = asTrimmedString(payload.address, 300);
  if (!address || address.length < 4) {
    return { error: 'Please provide a complete delivery address.' };
  }

  const city = asTrimmedString(payload.city, 100);
  const state = asTrimmedString(payload.state, 100);
  const pincode = asTrimmedString(payload.pincode, 12);

  if (!city || !state || !pincode || !/^[A-Za-z0-9\s\-]{4,12}$/.test(pincode)) {
    return { error: 'Please provide valid city, state, and pincode details.' };
  }

  const rawOccasionDate = asTrimmedString(payload.occasionDate, 20);
  let occasionDate: string | null = null;
  if (rawOccasionDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawOccasionDate)) {
      return { error: 'Occasion date must be in YYYY-MM-DD format.' };
    }
    occasionDate = rawOccasionDate;
  }

  const specialNotes = asTrimmedString(payload.specialNotes, 1000);

  const paymentMethod = asTrimmedString(payload.paymentMethod, 20).toLowerCase();
  if (!ALLOWED_PAYMENT_METHODS.has(paymentMethod)) {
    return { error: 'Invalid payment method selected.' };
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0 || payload.items.length > 50) {
    return { error: 'Order must contain between 1 and 50 items.' };
  }

  const validatedItems: OrderItemInput[] = [];
  let totalAmount = 0;

  for (const rawItem of payload.items) {
    if (!rawItem || typeof rawItem !== 'object') {
      return { error: 'Invalid item in order.' };
    }

    const item = rawItem as Record<string, unknown>;
    const productId = asTrimmedString(item.productId, 100);
    const productName = asTrimmedString(item.productName, 200);
    const unitPrice = Number(item.unitPrice);
    const quantity = Number(item.quantity);

    if (
      !productId ||
      !productName ||
      !Number.isFinite(unitPrice) ||
      unitPrice <= 0 ||
      unitPrice > 100_000_000 ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 50
    ) {
      return { error: 'Invalid item pricing or quantity in order.' };
    }

    const selectedBlouseStyle = asTrimmedString(item.selectedBlouseStyle, 100) || undefined;
    const blouseSize = asTrimmedString(item.blouseSize, 40) || undefined;
    const giftWrap = Boolean(item.giftWrap);

    validatedItems.push({
      productId,
      productName,
      unitPrice,
      quantity,
      selectedBlouseStyle,
      blouseSize,
      giftWrap,
    });

    totalAmount += unitPrice * quantity;
  }

  return {
    data: {
      fullName,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      occasionDate,
      specialNotes,
      paymentMethod: paymentMethod as 'upi' | 'card' | 'cod',
      items: validatedItems,
      totalAmount,
    },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/orders', async (req: Request, res: Response) => {
    const { data, error: validationError } = validateOrderPayload(req.body);
    if (validationError || !data) {
      res.status(400).json({ error: validationError || 'Invalid order details.' });
      return;
    }

    const { client: supabase, configError } = getSupabaseClient();
    if (!supabase) {
      res.status(503).json({
        error:
          configError ||
          'Order database is not configured yet. Please set SUPABASE_SERVICE_ROLE_KEY in Secrets.',
      });
      return;
    }

    const orderId = crypto.randomUUID();
    const orderNumber = `RG-${crypto.randomInt(100000, 1000000)}`;
    const trackingNumber = `RANGREZ-COURIER-${crypto.randomInt(100000, 1000000)}`;
    const status = 'In Weaver Workshop';

    const { error: orderInsertError } = await supabase.from('orders').insert({
      id: orderId,
      order_number: orderNumber,
      tracking_number: trackingNumber,
      full_name: data.fullName,
      phone: data.phone,
      email: data.email,
      address: data.address,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      occasion_date: data.occasionDate,
      special_notes: data.specialNotes,
      payment_method: data.paymentMethod,
      total_amount: data.totalAmount,
      status,
      items: data.items,
    });

    if (orderInsertError) {
      console.error('Supabase orders insert error:', orderInsertError.code, orderInsertError.message);
      const isMissingTable =
        orderInsertError.code === '42P01' || orderInsertError.code === 'PGRST205';
      res.status(isMissingTable ? 503 : 502).json({
        error: isMissingTable
          ? 'The orders table was not found in Supabase. Please run supabase/schema.sql in your Supabase SQL Editor.'
          : 'Unable to save your order to Supabase right now. Please check your Supabase project configuration and try again.',
      });
      return;
    }

    const itemRows = data.items.map((item) => ({
      order_id: orderId,
      product_id: item.productId,
      product_name: item.productName,
      unit_price: item.unitPrice,
      quantity: item.quantity,
      selected_blouse_style: item.selectedBlouseStyle ?? null,
      blouse_size: item.blouseSize ?? null,
      gift_wrap: Boolean(item.giftWrap),
    }));

    const { error: itemsInsertError } = await supabase.from('order_items').insert(itemRows);
    if (itemsInsertError) {
      // Order header is already persisted with the JSONB items column; log detail server-side.
      console.error('Supabase order_items insert error:', itemsInsertError.code, itemsInsertError.message);
    }

    res.status(201).json({
      id: orderId,
      orderNumber,
      trackingNumber,
      status,
      totalAmount: data.totalAmount,
      createdAt: new Date().toISOString(),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
