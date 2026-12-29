import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID?.trim() || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET?.trim() || '';

const isRazorpayConfigured = () => Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET);

const BOOKING_REF_PATTERN = /^TB-\d{4}-[A-Z0-9]{6}$/;

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Public config endpoint — exposes ONLY non-secret key ID & availability boolean
  app.get('/api/payments/config', (_req: Request, res: Response) => {
    res.json({
      razorpayEnabled: isRazorpayConfigured(),
      keyId: isRazorpayConfigured() ? RAZORPAY_KEY_ID : null,
    });
  });

  // Create Razorpay order on server using private merchant secret
  app.post('/api/payments/create-order', async (req: Request, res: Response) => {
    if (!isRazorpayConfigured()) {
      res.status(503).json({
        error: 'RAZORPAY_NOT_CONFIGURED',
        message: 'Online gateway keys are not configured yet. Please use UPI / UTR transfer.',
      });
      return;
    }

    const body = req.body as { amountInr?: unknown; bookingRef?: unknown; notes?: unknown };
    const amountInr = Number(body?.amountInr);
    const bookingRef = typeof body?.bookingRef === 'string' ? body.bookingRef.trim().toUpperCase() : '';

    if (!Number.isFinite(amountInr) || amountInr < 100 || amountInr > 500000) {
      res.status(400).json({ error: 'INVALID_AMOUNT', message: 'Deposit amount must be between INR 100 and 500000.' });
      return;
    }

    if (!BOOKING_REF_PATTERN.test(bookingRef)) {
      res.status(400).json({ error: 'INVALID_BOOKING_REF', message: 'Invalid booking reference format.' });
      return;
    }

    const amountPaise = Math.round(amountInr * 100);
    const authHeader = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');

    try {
      const response = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${authHeader}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: bookingRef,
          notes: {
            platform: 'The Braj',
            bookingRef,
          },
        }),
      });

      const data = (await response.json()) as { id?: string; amount?: number; currency?: string; error?: { description?: string } };
      if (!response.ok || !data.id) {
        res.status(502).json({
          error: 'ORDER_CREATION_FAILED',
          message: data.error?.description || 'Unable to initialize Razorpay order.',
        });
        return;
      }

      res.json({
        orderId: data.id,
        amount: data.amount ?? amountPaise,
        currency: data.currency ?? 'INR',
        keyId: RAZORPAY_KEY_ID,
      });
    } catch (error) {
      console.error('Razorpay order error:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({ error: 'GATEWAY_UNAVAILABLE', message: 'Payment gateway could not be reached.' });
    }
  });

  // Verify Razorpay checkout signature via HMAC-SHA256
  app.post('/api/payments/verify', (req: Request, res: Response) => {
    if (!isRazorpayConfigured()) {
      res.status(503).json({ error: 'RAZORPAY_NOT_CONFIGURED', message: 'Payment gateway is not configured.' });
      return;
    }

    const body = req.body as {
      razorpay_order_id?: unknown;
      razorpay_payment_id?: unknown;
      razorpay_signature?: unknown;
    };

    const orderId = typeof body?.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
    const paymentId = typeof body?.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
    const signature = typeof body?.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

    if (
      !orderId ||
      !paymentId ||
      !signature ||
      orderId.length > 100 ||
      paymentId.length > 100 ||
      !/^[a-f0-9]{64}$/i.test(signature)
    ) {
      res.status(400).json({ verified: false, error: 'INVALID_SIGNATURE_PAYLOAD' });
      return;
    }

    const expected = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expected, 'hex');
    const receivedBuf = Buffer.from(signature, 'hex');

    const verified =
      expectedBuf.length === receivedBuf.length && crypto.timingSafeEqual(expectedBuf, receivedBuf);

    if (!verified) {
      res.status(400).json({ verified: false, error: 'SIGNATURE_MISMATCH' });
      return;
    }

    res.json({
      verified: true,
      paymentReference: paymentId,
      orderId,
    });
  });

  // Mount Vite middleware in development, static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Braj server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
