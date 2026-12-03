import { createClient } from '@supabase/supabase-js';

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map((origin) => origin.trim()).filter(Boolean);

function respond(res, status, body) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, { success: false, message: 'Method not allowed.' });
  }
  const origin = req.headers.origin;
  if (!allowedOrigins.length) {
    return respond(res, 503, { success: false, message: 'The enquiry service is not configured yet.' });
  }
  if (!origin || !allowedOrigins.includes(origin)) {
    return respond(res, 403, { success: false, message: 'Request origin not allowed.' });
  }

  const body = req.body || {};
  if (typeof body.website === 'string' && body.website.trim()) return respond(res, 200, { success: true });

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const workflow = typeof body.workflow === 'string' ? body.workflow.trim() : '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || name.length > 100 || !emailPattern.test(email) || email.length > 254
      || company.length > 120 || !workflow || workflow.length > 2000) {
    return respond(res, 422, { success: false, message: 'Please check the form fields and try again.' });
  }

  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !secretKey) return respond(res, 503, { success: false, message: 'The enquiry service is not configured yet.' });

  try {
    const supabase = createClient(url, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from('enquiries').insert({ name, email, company, workflow, source: 'website' });
    if (error) throw error;
    return respond(res, 201, { success: true });
  } catch (error) {
    console.error('Enquiry storage failed:', error.message);
    return respond(res, 500, { success: false, message: 'We could not save your request. Please try again later.' });
  }
}
