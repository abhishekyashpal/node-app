// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Root route
app.get('/', (req, res) => {
  res.send('Hello, world Aaah!');
});

// Healthcheck route
app.get('/healthcheck', (req, res) => {
  res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

// Start the server
app.listen(PORT, () => {
  console.log(`PORT: ${PORT}`);
  console.log(`Server is running on http://localhost:${PORT}`);
});
