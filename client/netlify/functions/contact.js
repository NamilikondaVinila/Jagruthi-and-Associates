// Netlify Function that handles the contact form on Netlify (POST /api/contact).
// Set SMTP_USER, SMTP_PASS (Gmail app password) and MAIL_TO in
// Netlify > Project configuration > Environment variables.
import process from 'node:process';
import nodemailer from 'nodemailer';

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async (req) => {
  if (req.method !== 'POST') return json(405, { success: false, message: 'Method not allowed' });

  let data;
  try {
    data = await req.json();
  } catch {
    return json(400, { success: false, message: 'Invalid request.' });
  }

  const { name = '', email = '', phone = '', message = '', website = '' } = data || {};

  // Hidden trap field: real visitors never fill it in.
  if (website) return json(200, { success: true });

  const clean = {
    name: String(name).trim().slice(0, 100),
    email: String(email).trim().slice(0, 150),
    phone: String(phone).trim().slice(0, 20),
    message: String(message).trim().slice(0, 3000),
  };

  if (!clean.name || !clean.message || (!clean.email && !clean.phone)) {
    return json(400, { success: false, message: 'Please give your name, a message, and an email or phone number.' });
  }
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return json(400, { success: false, message: 'Please enter a valid email address.' });
  }

  const { SMTP_USER, SMTP_PASS, MAIL_TO, SMTP_HOST, SMTP_PORT } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('Email is not set up: add SMTP_USER and SMTP_PASS in Netlify environment variables.');
    return json(500, { success: false, message: 'Could not send your message. Please call or WhatsApp us.' });
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Website Enquiry" <${SMTP_USER}>`,
      to: MAIL_TO || SMTP_USER,
      replyTo: clean.email || undefined,
      subject: `New website enquiry from ${clean.name}`,
      text: `Name: ${clean.name}\nEmail: ${clean.email || '-'}\nPhone: ${clean.phone || '-'}\n\n${clean.message}`,
      html: `<p><b>Name:</b> ${escapeHtml(clean.name)}<br/>
             <b>Email:</b> ${escapeHtml(clean.email || '-')}<br/>
             <b>Phone:</b> ${escapeHtml(clean.phone || '-')}</p>
             <p style="white-space:pre-wrap">${escapeHtml(clean.message)}</p>`,
    });
    return json(200, { success: true, message: 'Message sent.' });
  } catch (err) {
    console.error('Could not send email:', err.message);
    return json(500, { success: false, message: 'Could not send your message. Please call or WhatsApp us.' });
  }
};

// Serve this function at /api/contact, the address the contact form already uses.
export const config = { path: '/api/contact' };
