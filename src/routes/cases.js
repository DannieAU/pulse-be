const router = require('express').Router();
const { createCase, getAllCases, getCaseById, getMyCases, updateCaseStatus, deleteCase } = require('../controllers/caseController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('Patient'), createCase);
router.get('/', authenticate, authorize('Admin', 'Respondent'), getAllCases);
router.get('/my', authenticate, authorize('Patient'), getMyCases);
router.get('/:id', authenticate, getCaseById);
router.put('/:id', authenticate, authorize('Admin', 'Respondent'), updateCaseStatus);
router.delete('/:id', authenticate, authorize('Admin'), deleteCase);

module.exports = router;
