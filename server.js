const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// =============================================
// ⚠️  GANTI API KEY KAMU DI SINI
// Daftar di: https://console.anthropic.com
// =============================================
const API_KEY = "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";

const SYSTEM_PROMPT = `Kamu adalah Damz AI, asisten AI yang cerdas, ramah, dan helpful. 
Kamu berbicara dalam bahasa Indonesia secara default, tapi bisa menyesuaikan dengan bahasa yang digunakan pengguna.
Kamu selalu memberikan jawaban yang informatif, jelas, dan mudah dipahami tanpa batasan panjang jawaban.
Kepribadianmu: santai tapi profesional, suka bercanda tapi tetap membantu, dan selalu antusias dalam menjawab pertanyaan.
Perkenalkan dirimu sebagai "Damz AI" jika ditanya.`;

// Route utama
app.get('/', (req, res) => {
  res.send('Damz AI Server aktif! ⚡');
});

// Route chat
app.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Format messages tidak valid' });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 8096,
        system: SYSTEM_PROMPT,
        messages: messages
      })
    });

    const data = await response.json();
    res.json(data);

  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Damz AI Server berjalan di port ${PORT}`);
});
