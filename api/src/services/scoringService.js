/**
 * Very simple demo scoring heuristics:
 * - Unknown TLD or IP in private range gets +30
 * - Short domain + many params + suspicious words increases score
 * This is JUST for demo; replace with ML later.
 */
const url = require('url');

function scoreUrl(targetUrl) {
  try {
    const u = new URL(targetUrl);
    let score = 10;
    if (!u.hostname.includes('.')) score += 20;
    if (u.hostname.endsWith('.tk') || u.hostname.endsWith('.pw')) score += 20;
    if (u.searchParams && [...u.searchParams].length > 3) score += 10;
    if (targetUrl.includes('login') || targetUrl.includes('verify') || targetUrl.includes('secure')) score += 15;
    return Math.min(95, score);
  } catch (e) {
    return 80;
  }
}

function scoreTransaction(payload = {}) {
  // payload: {amount, recipient, type, orig_domain}
  let score = 0;
  if (!payload) return 50;
  if (payload.amount && Number(payload.amount) > 1000) score += 30;
  if (payload.recipient && payload.recipient.includes('@')) score += 5;
  if (payload.orig_domain && payload.orig_domain.includes('login')) score += 20;
  return Math.min(95, score);
}

module.exports = { scoreUrl, scoreTransaction };
