const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const apdnRoutes = require('./routes/apdn');
const cbusRoutes = require('./routes/cbus');
const dpsnRoutes = require('./routes/dpsn');
const icdcRoutes = require('./routes/icdc');
const hapfRoutes = require('./routes/hapf');
const ttslRoutes = require('./routes/ttsl');
const agdpRoutes = require('./routes/agdp');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan('tiny'));

// Serve honeypot static pages
app.use('/honeypot', express.static(path.join(__dirname, '../../honeypot')));

// API routes
app.use('/api/apdn', apdnRoutes);
app.use('/api/cbus', cbusRoutes);
app.use('/api/dpsn', dpsnRoutes);
app.use('/api/icdc', icdcRoutes);
app.use('/api/hapf', hapfRoutes);
app.use('/api/ttsl', ttslRoutes);
app.use('/api/agdp', agdpRoutes);

// Basic health
app.get('/health', (req, res) => res.json({ status: 'ok', ts: Date.now() }));

// Root
app.get('/', (req, res) => res.send('Phish Prevent API is running. Visit /health'));

// Start
app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
