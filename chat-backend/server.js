const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); // allow cross-origin requests from host/front-end
app.use(express.json());

let messages = [];
let nextId = 1;

app.get('/messages', (req, res) => {
  res.json(messages);
});

app.post('/messages', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') return res.status(400).json({ error: 'text required' });
  const msg = { id: nextId++, text, timestamp: new Date().toISOString() };
  messages.push(msg);
  res.status(201).json(msg);
});

const port = 4000;
app.listen(port, () => {
  console.log(`Chat backend listening on port ${port}`);
});
