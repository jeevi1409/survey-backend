const GeoLog = require('../models/GeoLog');

/**
 * Log a geolocation event.
 * Fire-and-forget — errors are caught and logged but never propagated.
 */
const logGeo = async ({ userId, event, latitude, longitude, address, referenceId }) => {
  try {
    await GeoLog.create({ user: userId, event, latitude, longitude, address, referenceId });
  } catch (err) {
    console.error('[GeoLog Error]', err.message);
  }
};

module.exports = logGeo;
