const express = require('express');
const router = express.Router();
const honeypotService = require('../services/honeypotService');
const scoring = require('../services/scoringService');
const { v4: uuidv4 } = require('uuid');

// POST /api/apdn/check-url
// body: { url, source }
router.post('/check-url', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'missing url' });
  const score = scoring.scoreUrl(url);
  if (score > 50) {
    // create a honeypot id and return redirect
    const hid = uuidv4();
    const honeypot_url = `${req.protocol}://${req.get('host')}/honeypot/login-mock.html?hid=${hid}`;
    return res.json({ action: 'redirect', honeypot_url, score });
  }
  return res.json({ action: 'allow', score });
});

// POST /api/apdn/report-attack
// body: { hid, keystrokes, submitted_creds }
router.post('/report-attack', (req, res) => {
  const hid = req.body.hid || req.query.hid || null;
  const keystrokes = req.body.keystrokes || JSON.stringify(req.body) || '';
  const submitted_creds = req.body.submitted_creds || null;
  const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const ua = req.headers['user-agent'] || '';
  const result = honeypotService.saveAttack({ hid, ip, user_agent: ua, keystrokes, submitted_creds });
  return res.json({ ok: true, id: result.id, fingerprint: result.fingerprint });
});

// GET /api/apdn/list
router.get('/list', (req, res) => {
  const data = honeypotService.listAttacks(100);
  res.json({ attacks: data });
});

module.exports = router;
