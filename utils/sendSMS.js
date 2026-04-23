const https = require('https');

/**
 * Send SMS via MSG91
 * Docs: https://docs.msg91.com/reference/send-sms
 *
 * To use:
 *  1. Sign up at msg91.com
 *  2. Create a template and note the template_id
 *  3. Set SMS_API_KEY, SMS_SENDER_ID, SMS_TEMPLATE_ID in .env
 */
const sendSMS = async (mobile, message) => {
  // Sanitise mobile — remove spaces, dashes, leading +
  const cleanMobile = String(mobile).replace(/[\s\-\+]/g, '');

  if (!process.env.SMS_API_KEY || process.env.SMS_API_KEY === 'your_msg91_authkey_here') {
    // Development stub — log only
    console.log(`[SMS STUB] To: ${cleanMobile} | Message: ${message}`);
    return { success: true, stub: true };
  }

  try {
    const payload = JSON.stringify({
      sender: process.env.SMS_SENDER_ID || 'SURVEY',
      route: '4',
      country: '91',
      sms: [
        {
          message,
          to: [cleanMobile],
        },
      ],
    });

    const result = await new Promise((resolve, reject) => {
      const options = {
        hostname: 'api.msg91.com',
        path: '/api/v2/sendsms',
        method: 'POST',
        headers: {
          'authkey': process.env.SMS_API_KEY,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      };

      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch {
            resolve({ type: 'success', data });
          }
        });
      });

      req.on('error', reject);
      req.write(payload);
      req.end();
    });

    if (result.type === 'success' || result.type === 'SUCCESS') {
      return { success: true, result };
    } else {
      console.error('[SMS Error]', result);
      return { success: false, error: result };
    }
  } catch (err) {
    console.error('[SMS Error]', err.message);
    return { success: false, error: err.message };
  }
};

module.exports = sendSMS;
