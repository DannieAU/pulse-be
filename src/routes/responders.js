const router = require('express').Router();
const { getMyResponderProfile, updateMyResponderProfile, getAllResponders, getOnlineResponders } = require('../controllers/responderController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/me', authenticate, authorize('Respondent'), getMyResponderProfile);
router.put('/me', authenticate, authorize('Respondent'), updateMyResponderProfile);
router.get('/online', authenticate, getOnlineResponders);
router.get('/', authenticate, authorize('Admin'), getAllResponders);

module.exports = router;
