// Vercel Serverless Function (Node.js runtime) — Verify Razorpay HMAC-SHA256 Signature
import crypto from 'node:crypto';

export async function POST(request) {
    try {
        const keySecret = process.env.RAZORPAY_KEY_SECRET;
        if (!keySecret) {
            return Response.json({ verified: false, error: 'Missing RAZORPAY_KEY_SECRET' }, { status: 503 });
        }

        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return Response.json({ verified: false, error: 'Missing payment verification fields' }, { status: 400 });
        }

        const expected = crypto
            .createHmac('sha256', keySecret)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex');

        const isValid = crypto.timingSafeEqual(
            Buffer.from(expected, 'utf8'),
            Buffer.from(String(razorpay_signature), 'utf8')
        );

        if (!isValid) {
            return Response.json({ verified: false, error: 'Invalid payment signature' }, { status: 400 });
        }

        return Response.json({ verified: true, paymentId: razorpay_payment_id });
    } catch (err) {
        return Response.json({ verified: false, error: 'Verification failed' }, { status: 500 });
    }
}
