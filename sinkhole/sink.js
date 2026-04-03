const express = require('express');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;

// Logging requests
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Catch all requests
app.all('*', (req, res) => {
  console.log('Sinkhole captured request:', {
    method: req.method,
    url: req.originalUrl,
    headers: req.headers,
    body: req.body,
    ip: req.ip
  });

  // Respond with a harmless page
  res.send('<h2>Phishing content captured. This server is a sinkhole for analysis.</h2>');
});

app.listen(PORT, () => {
  console.log(`Sinkhole server listening on port ${PORT}`);
});
