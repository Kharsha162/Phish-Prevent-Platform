const express = require('express');
const router = express.Router();
const scoring = require('../services/scoringService');

// POST /api/cbus/check
// body: { url, domain, user_email }
router.post('/check', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'missing url' });
  const score = scoring.scoreUrl(url);
  let advice = 'Link looks normal.';
  if (score > 70) advice = 'High risk — consider not continuing.';
  else if (score > 45) advice = 'Medium risk — double-check domain and sender.';
  res.json({ risk: score, advice });
});

module.exports = router;
