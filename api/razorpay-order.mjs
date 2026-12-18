// Vercel Serverless Function (Node.js runtime) — Create Razorpay Order
// Requires Vercel Env Vars: RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET

export async function POST(request) {
    try {
        const keyId = process.env.RAZORPAY_KEY_ID;
        const keySecret = process.env.RAZORPAY_KEY_SECRET;

        if (!keyId || !keySecret) {
            return Response.json(
                { configured: false, error: 'Razorpay environment keys not configured yet.' },
                { status: 503 }
            );
        }

        const body = await request.json();
        const currency = body.currency === 'INR' ? 'INR' : 'USD';
        const numericAmount = Number(body.amount);

        if (!Number.isFinite(numericAmount) || numericAmount <= 0 || numericAmount > 10000000) {
            return Response.json({ error: 'Invalid payment amount.' }, { status: 400 });
        }

        // Convert major currency unit (USD / INR) into smallest subunit (cents / paise)
        const amountInSubunits = Math.round(numericAmount * 100);
        const receipt = `briz_${Date.now()}`;

        const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
        const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${authHeader}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                amount: amountInSubunits,
                currency,
                receipt,
                notes: {
                    plan: String(body.planName || 'Custom Project Payment').slice(0, 120),
                    client_name: String(body.clientName || '').slice(0, 100),
                    client_email: String(body.clientEmail || '').slice(0, 100),
                    client_phone: String(body.clientPhone || '').slice(0, 40)
                }
            })
        });

        const orderData = await rzpRes.json();
        if (!rzpRes.ok) {
            return Response.json(
                { error: orderData?.error?.description || 'Failed to create Razorpay order.' },
                { status: rzpRes.status }
            );
        }

        return Response.json({
            configured: true,
            keyId,
            orderId: orderData.id,
            amount: orderData.amount,
            currency: orderData.currency
        });
    } catch (err) {
        return Response.json({ error: 'Server error creating payment order.' }, { status: 500 });
    }
}
