const db = require('../config/db');

const createCase = async (req, res) => {
  const { patientName, riskLevel, location, notes } = req.body;
  if (!patientName) return res.status(400).json({ message: 'patientName is required' });

  // resolve patientId from logged-in patient user
  const [patientRows] = await db.query('SELECT id FROM patients WHERE userId = ?', [req.user.id]);
  const patientId = patientRows[0]?.id || null;

  const [result] = await db.query(
    'INSERT INTO cases (patientName, patientId, riskLevel, location, notes) VALUES (?,?,?,?,?)',
    [patientName, patientId, riskLevel || null, location || null, notes || null]
  );
  res.status(201).json({ message: 'Case created', caseId: result.insertId });
};

const getAllCases = async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.*, u.fullName AS responderName FROM cases c
     LEFT JOIN users u ON u.id = c.assignedResponderId ORDER BY c.createdAt DESC`
  );
  res.json(rows);
};

const getCaseById = async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.*, u.fullName AS responderName FROM cases c
     LEFT JOIN users u ON u.id = c.assignedResponderId WHERE c.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ message: 'Case not found' });
  res.json(rows[0]);
};

const getMyCases = async (req, res) => {
  const [patientRows] = await db.query('SELECT id FROM patients WHERE userId = ?', [req.user.id]);
  if (!patientRows.length) return res.status(404).json({ message: 'Patient profile not found' });

  const [rows] = await db.query(
    `SELECT c.*, u.fullName AS responderName FROM cases c
     LEFT JOIN users u ON u.id = c.assignedResponderId
     WHERE c.patientId = ? ORDER BY c.createdAt DESC`,
    [patientRows[0].id]
  );
  res.json(rows);
};

const updateCaseStatus = async (req, res) => {
  const { status, assignedResponderId } = req.body;
  const acceptedAt = status === 'IN_PROGRESS' ? new Date() : null;

  await db.query(
    `UPDATE cases SET
      status = COALESCE(?, status),
      assignedResponderId = COALESCE(?, assignedResponderId),
      acceptedAt = CASE WHEN ? = 'IN_PROGRESS' THEN CURRENT_TIMESTAMP ELSE acceptedAt END
     WHERE id = ?`,
    [status || null, assignedResponderId || null, status || null, req.params.id]
  );
  res.json({ message: 'Case updated' });
};

const deleteCase = async (req, res) => {
  await db.query('DELETE FROM cases WHERE id = ?', [req.params.id]);
  res.json({ message: 'Case deleted' });
};

module.exports = { createCase, getAllCases, getCaseById, getMyCases, updateCaseStatus, deleteCase };
