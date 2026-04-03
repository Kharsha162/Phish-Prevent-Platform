const express = require('express');
const router = express.Router();
const decoyService = require('../services/decoyService');

// GET /api/agdp/list
router.get('/list', (req, res) => {
  const list = decoyService.listDecoys(200);
  res.json({ decoys: list });
});

// POST /api/agdp/load-sample
router.post('/load-sample', (req, res) => {
  const list = decoyService.loadSampleDecoys();
  res.json({ loaded: list.length, decoys: list });
});

// POST /api/agdp/interaction { decoyId }
router.post('/interaction', (req, res) => {
  const { decoyId } = req.body;
  if (!decoyId) return res.status(400).json({ error: 'missing decoyId' });
  decoyService.recordInteraction(decoyId);
  res.json({ ok: true });
});

module.exports = router;
