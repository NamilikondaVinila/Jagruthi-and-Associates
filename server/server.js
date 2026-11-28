const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Allow only the listed site addresses to call the API (comma-separated).
// When unset (local development) every origin is allowed.
const allowedOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : {}));
app.use(express.json({ limit: '20kb' }));

// ---------- Email ----------
const mailReady = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
const transporter = mailReady
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (Number(process.env.SMTP_PORT) || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

if (!mailReady) {
  console.warn(
    'Email is not set up: contact form messages will only be printed here. ' +
      'Copy server/.env.example to server/.env and fill in SMTP_USER and SMTP_PASS.'
  );
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Simple rate limit: 5 messages per IP per 15 minutes ----------
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();
const rateLimit = (req, res, next) => {
  const now = Date.now();
  const recent = (hits.get(req.ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return res.status(429).json({ success: false, message: 'Too many messages. Please try again later or call us.' });
  }
  recent.push(now);
  hits.set(req.ip, recent);
  next();
};

// ---------- Routes ----------
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', service: 'Jagruthi and Associates API', email: mailReady });
});

app.post('/api/contact', rateLimit, async (req, res) => {
  const { name = '', email = '', phone = '', message = '', website = '' } = req.body || {};

  // "website" is a hidden field real visitors never fill in; bots usually do.
  if (website) return res.json({ success: true });

  const clean = {
    name: String(name).trim().slice(0, 100),
    email: String(email).trim().slice(0, 150),
    phone: String(phone).trim().slice(0, 20),
    message: String(message).trim().slice(0, 3000),
  };

  if (!clean.name || !clean.message || (!clean.email && !clean.phone)) {
    return res.status(400).json({ success: false, message: 'Please give your name, a message, and an email or phone number.' });
  }
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  console.log('--- New enquiry ---');
  console.log(clean);

  if (!transporter) return res.json({ success: true, message: 'Message received.' });

  try {
    await transporter.sendMail({
      from: `"Website Enquiry" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO || process.env.SMTP_USER,
      replyTo: clean.email || undefined,
      subject: `New website enquiry from ${clean.name}`,
      text: `Name: ${clean.name}\nEmail: ${clean.email || '-'}\nPhone: ${clean.phone || '-'}\n\n${clean.message}`,
      html: `<p><b>Name:</b> ${escapeHtml(clean.name)}<br/>
             <b>Email:</b> ${escapeHtml(clean.email || '-')}<br/>
             <b>Phone:</b> ${escapeHtml(clean.phone || '-')}</p>
             <p style="white-space:pre-wrap">${escapeHtml(clean.message)}</p>`,
    });
    res.json({ success: true, message: 'Message sent.' });
  } catch (err) {
    console.error('Could not send email:', err.message);
    res.status(500).json({ success: false, message: 'Could not send your message. Please call or WhatsApp us.' });
  }
});

// ---------- Serve the built website (client/dist) in production ----------
const distDir = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  // Any other non-API address returns the React app so page links work on refresh.
  app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(path.join(distDir, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
