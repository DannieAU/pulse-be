const db = require('../config/db');

const getMe = async (req, res) => {
  const [rows] = await db.query(
    'SELECT id, email, fullName, role, license, organization, createdAt FROM users WHERE id = ?',
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ message: 'User not found' });
  res.json(rows[0]);
};

const updateMe = async (req, res) => {
  const { fullName, license, organization } = req.body;
  await db.query(
    'UPDATE users SET fullName = COALESCE(?, fullName), license = COALESCE(?, license), organization = COALESCE(?, organization) WHERE id = ?',
    [fullName || null, license || null, organization || null, req.user.id]
  );
  res.json({ message: 'Profile updated' });
};

const getAllUsers = async (req, res) => {
  const [rows] = await db.query(
    'SELECT id, email, fullName, role, license, organization, createdAt FROM users'
  );
  res.json(rows);
};

const deleteUser = async (req, res) => {
  await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
  res.json({ message: 'User deleted' });
};

module.exports = { getMe, updateMe, getAllUsers, deleteUser };
