const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));

// Legacy rate limiting for older Node support
const rateLimit = {};
app.use((req, res, next) => {
  if (req.path === '/api/contact' && req.method === 'POST') {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    if (rateLimit[ip] && now - rateLimit[ip] < 60000) {
      return res.status(429).json({ error: 'Too many requests, please try again later.' });
    }
    rateLimit[ip] = now;
  }
  next();
});

// GET Projects
app.get('/api/projects', (req, res) => {
  const projectsPath = path.join(__dirname, 'projects.json');
  fs.readFile(projectsPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading projects.json:', err);
      return res.status(500).json({ error: 'Failed to load projects' });
    }
    try {
      const projects = JSON.parse(data);
      res.json(projects);
    } catch (parseErr) {
      console.error('Error parsing projects.json:', parseErr);
      res.status(500).json({ error: 'Failed to parse projects' });
    }
  });
});

// POST Contact Form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const submission = {
    id: Date.now(),
    name,
    email,
    message,
    date: new Date().toISOString()
  };

  const logPath = path.join(__dirname, 'submissions.json');
  
  fs.readFile(logPath, 'utf8', (err, data) => {
    let submissions = [];
    if (!err && data) {
      try {
        submissions = JSON.parse(data);
      } catch (e) {
        console.error('Error parsing submissions log:', e);
      }
    }
    
    submissions.push(submission);
    
    fs.writeFile(logPath, JSON.stringify(submissions, null, 2), (writeErr) => {
      if (writeErr) {
        console.error('Error saving submission:', writeErr);
        return res.status(500).json({ error: 'Failed to save submission' });
      }
      res.json({ success: true, message: 'Message received successfully!' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
