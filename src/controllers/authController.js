const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const register = async (req, res) => {
  const { email, password, fullName, role, license, organization } = req.body;
  if (!email || !password || !fullName)
    return res.status(400).json({ message: 'email, password, fullName are required' });

  const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length) return res.status(409).json({ message: 'Email already in use' });

  const hashed = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    'INSERT INTO users (email, password, fullName, role, license, organization) VALUES (?,?,?,?,?,?)',
    [email, hashed, fullName, role || 'Patient', license || null, organization || null]
  );

  const userId = result.insertId;

  if ((role || 'Patient') === 'Patient') {
    await db.query('INSERT INTO patients (userId) VALUES (?)', [userId]);
  } else if (role === 'Respondent') {
    await db.query('INSERT INTO responder_status (userId) VALUES (?)', [userId]);
  }

  res.status(201).json({ message: 'User registered', userId });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: 'email and password are required' });

  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });

  const user = rows[0];
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  const { password: _, ...userData } = user;
  res.json({ token, user: userData });
};

module.exports = { register, login };
