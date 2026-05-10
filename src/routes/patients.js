const router = require('express').Router();
const { getMyPatientProfile, updateMyPatientProfile, getAllPatients, getPatientById } = require('../controllers/patientController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/me', authenticate, authorize('Patient'), getMyPatientProfile);
router.put('/me', authenticate, authorize('Patient'), updateMyPatientProfile);
router.get('/', authenticate, authorize('Admin', 'Respondent'), getAllPatients);
router.get('/:id', authenticate, authorize('Admin', 'Respondent'), getPatientById);

module.exports = router;
