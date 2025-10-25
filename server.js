const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Simple API endpoint (optional)
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from Node.js running inside Kubernetes! 🚀' });
});

app.listen(PORT, () => {
  console.log(`🌐 Server running on port ${PORT}`);
});

