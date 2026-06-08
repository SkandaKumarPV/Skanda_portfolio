import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8082;

// Validate required SMTP env variables at runtime
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = process.env.SMTP_PORT;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const EMAIL_TO = process.env.EMAIL_TO || 'kumarskanda3@gmail.com';

const mailConfigured = Boolean(SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS);
if (!mailConfigured) {
  console.warn('Warning: SMTP credentials not configured. Mail sending is disabled. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS to enable.');
}

const transporter = mailConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT ? parseInt(SMTP_PORT, 10) : undefined,
      secure: SMTP_PORT === '465',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

app.get('/', (_req, res) => {
  res.json({ ok: true, message: 'Contact API running' });
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    console.log('/api/contact called with:', { name, email, message });
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Missing required fields' });
    }

    const mailOptions = {
      from: `${name} <${email}>`,
      to: EMAIL_TO,
      subject: `Portfolio contact from ${name}`,
      text: `You have a new message from ${name} (${email}):\n\n${message}`,
      html: `<p>You have a new message from <strong>${name}</strong> (<a href="mailto:${email}">${email}</a>):</p><p>${message.replace(/\n/g, '<br/>')}</p>`,
    };

    // If mail isn't configured, log and return a non-fatal response for testing
    if (!mailConfigured || !transporter) {
      console.log('Mail disabled — logged message:', mailOptions);
      return res.json({ ok: true, warning: 'Mail not configured — message logged on server.' });
    }

    try {
      await transporter.sendMail(mailOptions);
      return res.json({ ok: true });
    } catch (sendErr) {
      console.error('sendMail error:', sendErr);
      return res.status(502).json({ ok: false, error: 'Failed to send email', detail: sendErr && sendErr.message });
    }
  } catch (err) {
    console.error('Error in /api/contact', err);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Contact server listening on port ${PORT}`);
});
