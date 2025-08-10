import express from 'express';
import dotenv from 'dotenv';
import twilio from 'twilio';
import cors from 'cors';

dotenv.config();

const {
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  FROM_NUMBER,
  TO_NUMBER,
  PORT = process.env.PORT || 3000,
  API_KEY
} = process.env;

if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !FROM_NUMBER || !TO_NUMBER || !API_KEY) {
  console.error('❌ تحقق من متغيرات البيئة في ملف .env');
  process.exit(1);
}

const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
const app = express();
app.use(cors());
app.use(express.json());

// فحص حيوية
app.get('/', (req, res) => res.send('WhatsApp Alerts OK'));

// نقطة إرسال تنبيه
app.post('/send', async (req, res) => {
  try {
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== API_KEY) return res.status(401).json({ error: 'Unauthorized' });

    const { message, to } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'message is required (string)' });
    }

    const toNumber = to ? (to.startsWith('whatsapp:') ? to : `whatsapp:${to}`) : TO_NUMBER;

    const resp = await client.messages.create({
      from: FROM_NUMBER,
      to: toNumber,
      body: message
    });

    res.json({ sid: resp.sid, status: resp.status, to: toNumber });
  } catch (err) {
    console.error('Twilio error:', err?.message || err);
    res.status(500).json({ error: 'Failed to send WhatsApp message' });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
