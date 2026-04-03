const express = require('express');
const router = express.Router();
const sink = require('../services/sinkholeService');

// GET /api/dpsn/traffic
router.get('/traffic', (req, res) => {
  const data = sink.listRequests(200);
  res.json({ requests: data });
});

// POST /api/dpsn/log
// This could be called by a sink server to log activity
router.post('/log', (req, res) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || '';
  const entry = sink.logRequest({ path: req.path, ip, headers: req.headers, body: req.body });
  res.json({ ok: true, id: entry.id });
});

module.exports = router;
