const db = require('../config/db');

const getMyResponderProfile = async (req, res) => {
  const [rows] = await db.query(
    `SELECT rs.*, u.fullName, u.email, u.license, u.organization
     FROM responder_status rs JOIN users u ON u.id = rs.userId WHERE rs.userId = ?`,
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ message: 'Responder profile not found' });
  res.json(rows[0]);
};

const updateMyResponderProfile = async (req, res) => {
  const { status, bio, expertise, age, latitude, longitude } = req.body;
  await db.query(
    `UPDATE responder_status SET
      status = COALESCE(?, status),
      bio = COALESCE(?, bio),
      expertise = COALESCE(?, expertise),
      age = COALESCE(?, age),
      latitude = COALESCE(?, latitude),
      longitude = COALESCE(?, longitude),
      lastUpdated = CURRENT_TIMESTAMP
     WHERE userId = ?`,
    [
      status || null,
      bio || null,
      expertise ? JSON.stringify(expertise) : null,
      age || null,
      latitude ?? null,
      longitude ?? null,
      req.user.id,
    ]
  );
  res.json({ message: 'Responder profile updated' });
};

const getAllResponders = async (req, res) => {
  const [rows] = await db.query(
    `SELECT rs.*, u.fullName, u.email, u.license, u.organization
     FROM responder_status rs JOIN users u ON u.id = rs.userId`
  );
  res.json(rows);
};

const getOnlineResponders = async (req, res) => {
  const [rows] = await db.query(
    `SELECT rs.*, u.fullName, u.email, u.license, u.organization
     FROM responder_status rs JOIN users u ON u.id = rs.userId WHERE rs.status = 'ONLINE'`
  );
  res.json(rows);
};

module.exports = { getMyResponderProfile, updateMyResponderProfile, getAllResponders, getOnlineResponders };
