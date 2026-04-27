const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const SECRET = 'dev-secret-key'; 
const app = express();

app.use(cors());
app.use(bodyParser.json());
const users = [];
const cases = []; 
const admin = { user: 'admin', pass: 'admin123' };

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });

  const token = authHeader.split(' ')[1]; // Expected format: "Bearer <token>"
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch (e) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

app.post('/api/auth/signup', (req, res) => {
  const { name, phone, password } = req.body;
  if (!phone || !password) return res.status(400).json({ message: 'Phone and password required' });
  if (users.find(u => u.phone === phone)) return res.status(400).json({ message: 'User already exists' });

  const id = uuidv4();
  users.push({ id, name, phone, password }); 

  const token = jwt.sign({ id, phone }, SECRET, { expiresIn: '7d' });
  res.json({ token, userId: id });
});

app.post('/api/auth/login', (req, res) => {
  const { phone, password } = req.body;
  const u = users.find(x => x.phone === phone && x.password === password);
  if (!u) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: u.id, phone: u.phone }, SECRET, { expiresIn: '7d' });
  res.json({ token, name: u.name });
});

app.post('/api/admin/login', (req, res) => {
  const { user, pass } = req.body;
  if (user === admin.user && pass === admin.pass) {
    const token = jwt.sign({ admin: true }, SECRET, { expiresIn: '7d' });
    return res.json({ token });
  }
  res.status(401).json({ message: 'Invalid admin credentials' });
});

app.get('/api/cases', authMiddleware, (req, res) => {
  const list = cases.filter(c => c.userId === req.user.id);
  res.json(list);
});

app.post('/api/cases', authMiddleware, (req, res) => {
  try {
    const { cnr, type, number, year, party } = req.body;
    if (!cnr || !type || !number || !year) {
      return res.status(400).json({ message: 'All case details are required' });
    }
    const userId = req.user.id;
    const user = users.find(u => u.id === userId);
    if (!user) return res.status(401).json({ message: 'User not found' });

    const isDuplicate = cases.find(c => c.cnr === cnr && c.userId === userId);
    if (isDuplicate) return res.status(400).json({ message: 'CNR already registered' });

    const newCase = {
      id: uuidv4(),
      userId,
      cnr: cnr.toUpperCase().trim(),
      type,
      number,
      year: parseInt(year),
      party,
      phone: user.phone,
      createdAt: new Date().toISOString()
    };

    cases.push(newCase);
    res.status(201).json({ ok: true, case: newCase });
  } catch (error) {
    console.error("Post Case Error:", error);
    res.status(500).json({ message: 'Failed to save case' });
  }
});

app.delete('/api/cases/:id', authMiddleware, (req, res) => {
  const idx = cases.findIndex(c => c.id === req.params.id && c.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ message: 'Case not found' });
  
  cases.splice(idx, 1);
  res.json({ ok: true });
});

app.get('/api/stats', authMiddleware, (req, res) => {
  const userCases = cases.filter(c => c.userId === req.user.id).length;
  res.json({ cases: userCases, alerts: 0 });
});

app.get('/api/admin/stats', (req, res) => {
  res.json({ users: users.length, cases: cases.length });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});