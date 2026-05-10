const db = require('../config/db');

const getMyPatientProfile = async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.*, u.fullName, u.email FROM patients p
     JOIN users u ON u.id = p.userId WHERE p.userId = ?`,
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ message: 'Patient profile not found' });
  res.json(rows[0]);
};

const updateMyPatientProfile = async (req, res) => {
  const { age, bloodType, emergencyContact, medicalNotes, riskLevel } = req.body;
  await db.query(
    `UPDATE patients SET
      age = COALESCE(?, age),
      bloodType = COALESCE(?, bloodType),
      emergencyContact = COALESCE(?, emergencyContact),
      medicalNotes = COALESCE(?, medicalNotes),
      riskLevel = COALESCE(?, riskLevel)
     WHERE userId = ?`,
    [age || null, bloodType || null, emergencyContact || null, medicalNotes || null, riskLevel || null, req.user.id]
  );
  res.json({ message: 'Patient profile updated' });
};

const getAllPatients = async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.*, u.fullName, u.email FROM patients p JOIN users u ON u.id = p.userId`
  );
  res.json(rows);
};

const getPatientById = async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.*, u.fullName, u.email FROM patients p
     JOIN users u ON u.id = p.userId WHERE p.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ message: 'Patient not found' });
  res.json(rows[0]);
};

module.exports = { getMyPatientProfile, updateMyPatientProfile, getAllPatients, getPatientById };
