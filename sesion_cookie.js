const express = require('express');
const session = require('express-session');
const app = express();

// Parse JSON for POST requests
app.use(express.json());

// Setup session
app.use(session({
  secret: 'meenaSecretKey',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false, httpOnly: true, maxAge: 600000 } // 10 min
}));

// --------------------
// ROUTES
// --------------------

// GET login (for browser testing)
app.get('/login', (req, res) => {
  const username = req.query.username;
  const password = req.query.password;

  if(username === 'meena' && password === '123') {
    req.session.user = username;
    res.send('Logged in! Session created.');
  } else {
    res.status(401).send('Invalid credentials');
  }
});

// POST login (for REST Client / Postman)
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if(username === 'meena' && password === '123') {
    req.session.user = username;
    res.send('Logged in! Session ID sent as cookie.');
  } else {
    res.status(401).send('Invalid credentials');
  }
});

// Protected dashboard
app.get('/dashboard', (req, res) => {
  console.log('Session:', req.session); // Debug
  if(req.session.user) {
    res.send(`Welcome ${req.session.user} to your dashboard`);
  } else {
    res.status(401).send('Please login');
  }
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.send('Logged out!');
});

// Start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
