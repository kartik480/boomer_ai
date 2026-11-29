import express from 'express';
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());
app.get('/api/status', (_req, res) => res.json({ name: 'Boomer AI API', status: 'online', version: '0.1.0', message: 'Marketing site API is running.' }));
app.post('/api/waitlist', (req, res) => {
  const { email } = req.body || {};
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'A valid email is required.' });
  // Demo endpoint: replace this with a database or mailing-list provider.
  console.log(`Waitlist signup: ${email}`);
  return res.status(201).json({ success: true, message: 'Thanks for joining the Boomer AI early-access list!' });
});
app.listen(PORT, () => console.log(`Boomer API listening on http://localhost:${PORT}`));
