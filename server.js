// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors'); // Required for cross-origin requests

const app = express();
const port = process.env.PORT || 3001;

// Enable CORS for all routes
app.use(cors());

// Serve db.json
app.get('/db.json', (req, res) => {
  const dbPath = path.join(__dirname, 'DB', 'db.json');
  fs.readFile(dbPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading db.json:', err);
      return res.status(500).json({ error: 'Failed to load db.json' });
    }
    res.json(JSON.parse(data));
  });
});

// A simple endpoint for login (client-side logic remains for now)
// In a real app, you'd move authentication logic here
app.post('/login', express.json(), (req, res) => {
    // For now, this just acknowledges the request, actual login logic is client-side
    // This endpoint exists to prevent 404s from the frontend calls
    res.status(200).json({ message: "Login request received by backend (client-side handles auth)" });
});


// Basic root route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
