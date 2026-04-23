const router = require('express').Router();
const ctrl = require('../controllers/geoLog.controller');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('manager'));  // Only managers can query geo logs

// GET /api/geologs?userId=&event=&from=&to=&page=&limit=
router.get('/', ctrl.getGeoLogs);

// GET /api/geologs/user/:userId
router.get('/user/:userId', ctrl.getUserGeoLogs);

module.exports = router;
