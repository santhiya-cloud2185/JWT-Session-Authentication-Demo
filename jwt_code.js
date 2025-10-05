const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

const SECRET_KEY = 'meenaJWTSecret';

// --------------------
// Routes
// --------------------

// Browser-friendly GET login route
app.get('/login', (req, res) => {
  const username = req.query.username;
  const password = req.query.password;

  if(username === 'meena' && password === '123') {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '3m' });
    res.send(`Logged in! Your token: ${token}`);
  } else {
    res.send('Invalid credentials');
  }
});

// Dashboard for browser testing
app.get('/dashboard-browser', (req, res) => {
  const token = req.query.token;

  if(!token) return res.send('Token missing!');

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if(err) return res.send('Invalid or expired token!');
    res.send(`Welcome ${user.username} to your dashboard (via browser)`);
  });
});

// Start server
app.listen(5000, () => {
  console.log('JWT Clean Server running on port 5000');
});
