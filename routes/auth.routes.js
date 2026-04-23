const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.post('/login',       ctrl.login);
router.post('/send-otp',    ctrl.sendOTP);
router.post('/verify-otp',  ctrl.verifyOTP);

// Protected routes
router.get('/me',              protect, ctrl.getMe);
router.put('/fcm-token',       protect, ctrl.updateFCMToken);
router.post('/logout',         protect, ctrl.logout);

// Manager only
router.post('/register',       protect, authorize('manager'), ctrl.register);
router.put('/users/:id',       protect, authorize('manager'), ctrl.updateUser);

// Manager + Stakeholder
router.get('/users',           protect, authorize('manager', 'stakeholder'), ctrl.getAllUsers);

module.exports = router;
