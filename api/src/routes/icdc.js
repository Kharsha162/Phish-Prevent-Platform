const express = require('express');
const router = express.Router();
const aliasService = require('../services/aliasService');
const { v4: uuidv4 } = require('uuid');

// POST /api/icdc/create-alias  { realEmail, ttlDays }
router.post('/create-alias', (req, res) => {
  const { realEmail, ttlDays } = req.body;
  if (!realEmail) return res.status(400).json({ error: 'missing realEmail' });
  const alias = aliasService.createAlias(realEmail, ttlDays || 7);
  res.json({ ok: true, alias });
});

// GET /api/icdc/hit?alias=...
// Simulate an incoming message to the alias; will mark destroyed and return fingerprint info.
router.get('/hit', (req, res) => {
  const aliasEmail = req.query.alias;
  if (!aliasEmail) return res.status(400).json({ error: 'missing alias' });
  const a = aliasService.getAliasByEmail(aliasEmail);
  if (!a) return res.status(404).json({ error: 'alias not found' });
  aliasService.destroyAliasById(a.id);
  res.json({ ok: true, destroyed: true, alias: a });
});

module.exports = router;
