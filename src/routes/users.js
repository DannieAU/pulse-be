const router = require('express').Router();
const { getMe, updateMe, getAllUsers, deleteUser } = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/me', authenticate, getMe);
router.put('/me', authenticate, updateMe);
router.get('/', authenticate, authorize('Admin'), getAllUsers);
router.delete('/:id', authenticate, authorize('Admin'), deleteUser);

module.exports = router;
