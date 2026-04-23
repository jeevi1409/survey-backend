const mongoose = require('mongoose');

const geoLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: {
    type: String,
    enum: ['login', 'survey_start', 'survey_complete', 'attendance_checkin', 'attendance_checkout'],
    required: true,
  },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  address: { type: String },
  referenceId: { type: mongoose.Schema.Types.ObjectId },
  capturedAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Index for efficient queries by user + event + date
geoLogSchema.index({ user: 1, capturedAt: -1 });
geoLogSchema.index({ event: 1, capturedAt: -1 });

module.exports = mongoose.model('GeoLog', geoLogSchema);
