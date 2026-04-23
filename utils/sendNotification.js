const Notification = require('../models/Notification');

/**
 * Create in-app notification records in MongoDB.
 * Recipients can poll GET /api/notifications to read them.
 *
 * @param {Object} opts
 * @param {Array|string|ObjectId} opts.recipients   one or many user _id values
 * @param {string} opts.title
 * @param {string} opts.message
 * @param {string} opts.type
 * @param {ObjectId} [opts.referenceId]
 * @param {string}   [opts.referenceModel]
 */
const sendNotification = async ({ recipients, title, message, type, referenceId, referenceModel }) => {
  try {
    const ids = Array.isArray(recipients) ? recipients : [recipients];
    if (!ids.length) return;

    const notifications = ids.map((recipient) => ({
      recipient,
      title,
      message,
      type,
      referenceId,
      referenceModel,
    }));

    await Notification.insertMany(notifications);
    console.log(`[Notification] ${type} | Sent to ${ids.length} recipient(s)`);
  } catch (err) {
    console.error('[Notification Error]', err.message);
  }
};

module.exports = sendNotification;
