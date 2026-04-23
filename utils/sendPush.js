// Push notifications are not enabled (no Firebase).
// This is a no-op stub so no other code needs to change.
const sendPush = async () => ({ success: false, error: 'Push not configured' });
module.exports = sendPush;