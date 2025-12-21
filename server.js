const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'trees.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

function generateUniqueId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
}

async function readData() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

async function writeData(data) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function validateTree(body) {
  const { manufacturer_name, height_cm, price_uah, material } = body;
  if (!manufacturer_name || manufacturer_name.trim().length < 3) return 'Назва виробника має бути довшою за 3 символи.';
  if (typeof height_cm !== 'number' || height_cm < 50 || height_cm > 400) return 'Висота повинна бути в діапазоні від 50 до 400 см.';
  if (typeof price_uah !== 'number' || isNaN(price_uah) || price_uah < 100) return 'Ціна повинна бути коректною і не менше 100 UAH.';
  if (!material || material === '') return 'Будь ласка, оберіть матеріал виробництва.';
  return null;
}

app.get('/api/trees', async (req, res) => {
  const trees = await readData();
  res.json(trees);
});

app.get('/api/trees/:id', async (req, res) => {
  const trees = await readData();
  const found = trees.find(t => t.id === req.params.id);
  if (!found) return res.status(404).json({ error: 'Not found' });
  res.json(found);
});

app.post('/api/trees', async (req, res) => {
  const body = req.body;
  const err = validateTree(body);
  if (err) return res.status(400).json({ error: err });

  const trees = await readData();
  const newItem = {
    id: generateUniqueId(),
    manufacturer_name: body.manufacturer_name,
    height_cm: body.height_cm,
    price_uah: body.price_uah,
    material: body.material
  };
  trees.push(newItem);
  await writeData(trees);
  res.status(201).json(newItem);
});

app.put('/api/trees/:id', async (req, res) => {
  const body = req.body;
  const err = validateTree(body);
  if (err) return res.status(400).json({ error: err });

  const trees = await readData();
  const idx = trees.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const updated = { ...trees[idx], ...body };
  trees[idx] = updated;
  await writeData(trees);
  res.json(updated);
});

app.delete('/api/trees/:id', async (req, res) => {
  const trees = await readData();
  const idx = trees.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  trees.splice(idx, 1);
  await writeData(trees);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
