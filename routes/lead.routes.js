const router = require('express').Router();
const ctrl = require('../controllers/lead.controller');
const { protect, authorize } = require('../middleware/auth');
const uploadExcel = require('../middleware/uploadExcel');

router.use(protect);

// All authenticated users can read leads (controller filters by role)
router.get('/',    ctrl.getLeads);
router.get('/:id', ctrl.getLead);

// Manager only
router.post('/',            authorize('manager'), ctrl.createLead);
router.put('/:id',          authorize('manager'), ctrl.updateLead);
router.delete('/:id',       authorize('manager'), ctrl.deleteLead);
router.post('/:id/assign',  authorize('manager'), ctrl.assignLead);

// Bulk Excel import — manager only
router.post('/import/excel',
  authorize('manager'),
  uploadExcel.single('file'),
  ctrl.importLeads
);

module.exports = router;
