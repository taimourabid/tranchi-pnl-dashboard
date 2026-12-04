const express = require('express');
const fs      = require('fs');
const path    = require('path');
const crypto  = require('crypto');

const app       = express();
const DATA_PATH      = path.join(__dirname, 'data.json');
const DATA_JULY_PATH = path.join(__dirname, 'data_july.json');
const DATA_AUG_PATH  = path.join(__dirname, 'data_august.json');
const DATA_SEP_CLOSERS_PATH = path.join(__dirname, 'data_september_closers.json');
const DATA_OCT_PATH = path.join(__dirname, 'data_october.json');
const DATA_NOV_PATH = path.join(__dirname, 'data_november.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readData()       { return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8')); }
function writeData(d)     { fs.writeFileSync(DATA_PATH, JSON.stringify(d, null, 2)); }
function readJuly()       { return JSON.parse(fs.readFileSync(DATA_JULY_PATH, 'utf-8')); }
function writeJuly(d)     { fs.writeFileSync(DATA_JULY_PATH, JSON.stringify(d, null, 2)); }
function readAug()        { return JSON.parse(fs.readFileSync(DATA_AUG_PATH, 'utf-8')); }
function writeAug(d)      { fs.writeFileSync(DATA_AUG_PATH, JSON.stringify(d, null, 2)); }
function uid()            { return crypto.randomUUID(); }

// September P&L dashboard
app.get('/september', (req, res) => res.sendFile(path.join(__dirname, 'public', 'september.html')));

app.get('/september/api/data', (req, res) => {
  const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  res.json(d);
});

app.post('/september/api/transactions', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  const txn = { id: uid(), ...req.body, amount: parseFloat(req.body.amount) };
  raw.transactions.push(txn);
  fs.writeFileSync(path.join(__dirname, 'data_september.json'), JSON.stringify(raw, null, 2));
  res.json(txn);
});

app.delete('/september/api/transactions/:id', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  raw.transactions = raw.transactions.filter(t => t.id !== req.params.id);
  fs.writeFileSync(path.join(__dirname, 'data_september.json'), JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

app.post('/september/api/expenses', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  const cat = { id: uid(), label: req.body.label, items: [] };
  raw.expenses.push(cat);
  fs.writeFileSync(path.join(__dirname, 'data_september.json'), JSON.stringify(raw, null, 2));
  res.json(cat);
});

app.delete('/september/api/expenses/:id', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  raw.expenses = raw.expenses.filter(e => e.id !== req.params.id);
  fs.writeFileSync(path.join(__dirname, 'data_september.json'), JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

app.post('/september/api/expenses/:catId/items', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  const cat = raw.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  const item = { id: uid(), name: req.body.name, amount: parseFloat(req.body.amount) };
  cat.items.push(item);
  fs.writeFileSync(path.join(__dirname, 'data_september.json'), JSON.stringify(raw, null, 2));
  res.json(item);
});

app.delete('/september/api/expenses/:catId/items/:itemId', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'data_september.json'), 'utf-8'));
  const cat = raw.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  cat.items = cat.items.filter(i => i.id !== req.params.itemId);
  fs.writeFileSync(path.join(__dirname, 'data_september.json'), JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

// October P&L dashboard
app.get('/october', (req, res) => res.sendFile(path.join(__dirname, 'public', 'october.html')));

app.get('/october/api/data', (req, res) => {
  const d = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  res.json(d);
});

app.post('/october/api/transactions', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  const txn = { id: uid(), ...req.body, amount: parseFloat(req.body.amount) };
  raw.transactions.push(txn);
  fs.writeFileSync(DATA_OCT_PATH, JSON.stringify(raw, null, 2));
  res.json(txn);
});

app.delete('/october/api/transactions/:id', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  raw.transactions = raw.transactions.filter(t => t.id !== req.params.id);
  fs.writeFileSync(DATA_OCT_PATH, JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

app.post('/october/api/expenses', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  const cat = { id: uid(), label: req.body.label, items: [] };
  raw.expenses.push(cat);
  fs.writeFileSync(DATA_OCT_PATH, JSON.stringify(raw, null, 2));
  res.json(cat);
});

app.delete('/october/api/expenses/:id', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  raw.expenses = raw.expenses.filter(e => e.id !== req.params.id);
  fs.writeFileSync(DATA_OCT_PATH, JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

app.post('/october/api/expenses/:catId/items', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  const cat = raw.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  const item = { id: uid(), name: req.body.name, amount: parseFloat(req.body.amount) };
  cat.items.push(item);
  fs.writeFileSync(DATA_OCT_PATH, JSON.stringify(raw, null, 2));
  res.json(item);
});

app.delete('/october/api/expenses/:catId/items/:itemId', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_OCT_PATH, 'utf-8'));
  const cat = raw.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  cat.items = cat.items.filter(i => i.id !== req.params.itemId);
  fs.writeFileSync(DATA_OCT_PATH, JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

// November P&L dashboard
app.get('/november', (req, res) => res.sendFile(path.join(__dirname, 'public', 'november.html')));

app.get('/november/api/data', (req, res) => {
  const d = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  res.json(d);
});

app.post('/november/api/transactions', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  const txn = { id: uid(), ...req.body, amount: parseFloat(req.body.amount) };
  raw.transactions.push(txn);
  fs.writeFileSync(DATA_NOV_PATH, JSON.stringify(raw, null, 2));
  res.json(txn);
});

app.delete('/november/api/transactions/:id', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  raw.transactions = raw.transactions.filter(t => t.id !== req.params.id);
  fs.writeFileSync(DATA_NOV_PATH, JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

app.post('/november/api/expenses', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  const cat = { id: uid(), label: req.body.label, items: [] };
  raw.expenses.push(cat);
  fs.writeFileSync(DATA_NOV_PATH, JSON.stringify(raw, null, 2));
  res.json(cat);
});

app.delete('/november/api/expenses/:id', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  raw.expenses = raw.expenses.filter(e => e.id !== req.params.id);
  fs.writeFileSync(DATA_NOV_PATH, JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

app.post('/november/api/expenses/:catId/items', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  const cat = raw.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  const item = { id: uid(), name: req.body.name, amount: parseFloat(req.body.amount) };
  cat.items.push(item);
  fs.writeFileSync(DATA_NOV_PATH, JSON.stringify(raw, null, 2));
  res.json(item);
});

app.delete('/november/api/expenses/:catId/items/:itemId', (req, res) => {
  const raw = JSON.parse(fs.readFileSync(DATA_NOV_PATH, 'utf-8'));
  const cat = raw.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  cat.items = cat.items.filter(i => i.id !== req.params.itemId);
  fs.writeFileSync(DATA_NOV_PATH, JSON.stringify(raw, null, 2));
  res.json({ ok: true });
});

// September Closers dashboard
app.get('/september-closers', (req, res) => res.sendFile(path.join(__dirname, 'public', 'september-closers.html')));
app.get('/september-closers/api/data', (req, res) => res.json(JSON.parse(fs.readFileSync(DATA_SEP_CLOSERS_PATH, 'utf-8'))));

// Overview
app.get('/overview', (req, res) => res.sendFile(path.join(__dirname, 'public', 'overview.html')));

// August dashboard
app.get('/august', (req, res) => res.sendFile(path.join(__dirname, 'public', 'august.html')));

app.get('/august/api/data', (req, res) => res.json(readAug()));

app.post('/august/api/transactions', (req, res) => {
  const data = readAug();
  const txn  = { id: uid(), ...req.body, amount: parseFloat(req.body.amount) };
  data.transactions.push(txn);
  writeAug(data);
  res.json(txn);
});

app.delete('/august/api/transactions/:id', (req, res) => {
  const data = readAug();
  data.transactions = data.transactions.filter(t => t.id !== req.params.id);
  writeAug(data);
  res.json({ ok: true });
});

app.post('/august/api/expenses', (req, res) => {
  const data = readAug();
  const cat  = { id: uid(), label: req.body.label, items: [] };
  data.expenses.push(cat);
  writeAug(data);
  res.json(cat);
});

app.delete('/august/api/expenses/:id', (req, res) => {
  const data = readAug();
  data.expenses = data.expenses.filter(e => e.id !== req.params.id);
  writeAug(data);
  res.json({ ok: true });
});

app.post('/august/api/expenses/:catId/items', (req, res) => {
  const data = readAug();
  const cat  = data.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  const item = { id: uid(), name: req.body.name, amount: parseFloat(req.body.amount) };
  cat.items.push(item);
  writeAug(data);
  res.json(item);
});

app.delete('/august/api/expenses/:catId/items/:itemId', (req, res) => {
  const data = readAug();
  const cat  = data.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  cat.items = cat.items.filter(i => i.id !== req.params.itemId);
  writeAug(data);
  res.json({ ok: true });
});

// July dashboard
app.get('/july', (req, res) => res.sendFile(path.join(__dirname, 'public', 'july.html')));

app.get('/july/api/data', (req, res) => res.json(readJuly()));

app.post('/july/api/transactions', (req, res) => {
  const data = readJuly();
  const txn  = { id: uid(), ...req.body, amount: parseFloat(req.body.amount) };
  data.transactions.push(txn);
  writeJuly(data);
  res.json(txn);
});

app.delete('/july/api/transactions/:id', (req, res) => {
  const data = readJuly();
  data.transactions = data.transactions.filter(t => t.id !== req.params.id);
  writeJuly(data);
  res.json({ ok: true });
});

app.post('/july/api/expenses', (req, res) => {
  const data = readJuly();
  const cat  = { id: uid(), label: req.body.label, items: [] };
  data.expenses.push(cat);
  writeJuly(data);
  res.json(cat);
});

app.delete('/july/api/expenses/:id', (req, res) => {
  const data = readJuly();
  data.expenses = data.expenses.filter(e => e.id !== req.params.id);
  writeJuly(data);
  res.json({ ok: true });
});

app.post('/july/api/expenses/:catId/items', (req, res) => {
  const data = readJuly();
  const cat  = data.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  const item = { id: uid(), name: req.body.name, amount: parseFloat(req.body.amount) };
  cat.items.push(item);
  writeJuly(data);
  res.json(item);
});

app.delete('/july/api/expenses/:catId/items/:itemId', (req, res) => {
  const data = readJuly();
  const cat  = data.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  cat.items = cat.items.filter(i => i.id !== req.params.itemId);
  writeJuly(data);
  res.json({ ok: true });
});

app.get('/api/data', (req, res) => res.json(readData()));

app.post('/api/transactions', (req, res) => {
  const data = readData();
  const txn  = { id: uid(), ...req.body, amount: parseFloat(req.body.amount) };
  data.transactions.push(txn);
  writeData(data);
  res.json(txn);
});

app.delete('/api/transactions/:id', (req, res) => {
  const data = readData();
  data.transactions = data.transactions.filter(t => t.id !== req.params.id);
  writeData(data);
  res.json({ ok: true });
});

app.post('/api/expenses', (req, res) => {
  const data = readData();
  const cat  = { id: uid(), label: req.body.label, items: [] };
  data.expenses.push(cat);
  writeData(data);
  res.json(cat);
});

app.delete('/api/expenses/:id', (req, res) => {
  const data = readData();
  data.expenses = data.expenses.filter(e => e.id !== req.params.id);
  writeData(data);
  res.json({ ok: true });
});

app.post('/api/expenses/:catId/items', (req, res) => {
  const data = readData();
  const cat  = data.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  const item = { id: uid(), name: req.body.name, amount: parseFloat(req.body.amount) };
  cat.items.push(item);
  writeData(data);
  res.json(item);
});

app.delete('/api/expenses/:catId/items/:itemId', (req, res) => {
  const data = readData();
  const cat  = data.expenses.find(e => e.id === req.params.catId);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  cat.items = cat.items.filter(i => i.id !== req.params.itemId);
  writeData(data);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Tranchi P&L running on port ${PORT}`));
