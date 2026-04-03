const crypto = require('crypto');

function makeFingerprint({ ip = '', ua = '', extra = '' }) {
  const h = crypto.createHash('sha256');
  h.update(ip + '|' + ua + '|' + extra);
  return h.digest('hex').slice(0, 32);
}

module.exports = { makeFingerprint };
