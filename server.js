const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok', version: '1.0.0' }));
app.get('/api/ping', (req, res) => {
  res.json({
    version: '1.0.0',
    message: 'pong from matrix-backend v1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`matrix-backend v1.0.0 listening on port ${PORT}`);
});
