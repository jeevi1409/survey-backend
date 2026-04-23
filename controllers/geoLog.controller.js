const GeoLog = require('../models/GeoLog');

// GET /api/geologs
// Query params: userId, event, from, to, page, limit
exports.getGeoLogs = async (req, res) => {
  try {
    const { userId, event, from, to, page = 1, limit = 50 } = req.query;
    const filter = {};

    if (userId) filter.user = userId;
    if (event) filter.event = event;
    if (from || to) {
      filter.capturedAt = {};
      if (from) filter.capturedAt.$gte = new Date(from);
      if (to) filter.capturedAt.$lte = new Date(to);
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [logs, total] = await Promise.all([
      GeoLog.find(filter)
        .populate('user', 'name role employeeId')
        .sort('-capturedAt')
        .skip(skip)
        .limit(Number(limit)),
      GeoLog.countDocuments(filter),
    ]);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: logs,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/geologs/user/:userId  — all geo events for a specific user
exports.getUserGeoLogs = async (req, res) => {
  try {
    const { event, from, to, page = 1, limit = 50 } = req.query;
    const filter = { user: req.params.userId };

    if (event) filter.event = event;
    if (from || to) {
      filter.capturedAt = {};
      if (from) filter.capturedAt.$gte = new Date(from);
      if (to) filter.capturedAt.$lte = new Date(to);
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [logs, total] = await Promise.all([
      GeoLog.find(filter)
        .populate('user', 'name role employeeId')
        .sort('-capturedAt')
        .skip(skip)
        .limit(Number(limit)),
      GeoLog.countDocuments(filter),
    ]);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: logs,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
