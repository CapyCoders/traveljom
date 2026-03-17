const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());  // Enable CORS for all origins

app.get('/api/config', (req, res) => {
  console.log('Received request to /api/config');
  res.json({ apiHost: 'http://localhost:5000' });
});

app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
