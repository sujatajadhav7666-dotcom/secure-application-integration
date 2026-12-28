const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const db = require('./db');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.static('../frontend'));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many applications. Try again later.' }
});
app.use(limiter);

app.get('/api/internships', (req, res) => {
  db.all(`SELECT * FROM internships`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Failed to load internships' });
    res.json(rows);
  });
});

function validateApplication(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 3) errors.name = 'Name must be at least 3 characters';
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Valid email is required';
  if (!data.internshipId) errors.internshipId = 'Please select an internship';
  return errors;
}

app.post('/api/apply', formLimiter, (req, res) => {
  const errors = validateApplication(req.body);
  if (Object.keys(errors).length > 0) return res.status(400).json({ errors });

  const { name, email, internshipId } = req.body;
  db.run(
    `INSERT INTO applications (name, email, internshipId) VALUES (?, ?, ?)`,
    [name.trim(), email.trim(), internshipId],
    function (err) {
      if (err) return res.status(500).json({ error: 'Server error. Please retry.' });
      res.status(201).json({ message: 'Application submitted successfully!', id: this.lastID });
    }
  );
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
