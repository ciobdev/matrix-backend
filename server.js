const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: 'Database Cluster Config', tier: 'Enterprise', price: 299 },
  { id: 2, name: 'Redis Broker Node', tier: 'Professional', price: 99 },
  { id: 3, name: 'Traefik Ingress Router', tier: 'Standard', price: 49 }
];

app.get('/health', (req, res) => res.json({ status: 'ok', version: '2.0.0' }));

app.get('/api/ping', (req, res) => {
  res.json({
    version: '2.0.0',
    message: 'pong from matrix-backend v2.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/items', (req, res) => {
  res.json({ version: '2.0.0', total: items.length, items });
});

app.post('/api/items', (req, res) => {
  const newItem = { id: items.length + 1, name: req.body.name || 'New Service', tier: 'Custom', price: req.body.price || 50 };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`matrix-backend v2.0.0 listening on port ${PORT}`);
});
