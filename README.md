# JWT-Session-Authentication-Demo
A browser-friendly Node.js project demonstrating user login, dashboard access, and logout using both Session + Cookies and JWT (JSON Web Token) with token expiration.
# JWT & Session Authentication Demo

This is a **Node.js project** demonstrating authentication using **Session + Cookies** and **JWT (JSON Web Token)**. It is designed to be **browser-friendly**, so you can test login, dashboard access, and logout directly in your browser.

## Features

- **Session + Cookie Authentication**
  - Login using username & password
  - Dashboard access protected by session
  - Logout destroys session

- **JWT Authentication**
  - Login generates a JWT token
  - Dashboard access requires a valid token
  - Token expires after a set time (e.g., 3 minutes)
  - Browser-friendly testing routes included

- **Stateless Authentication**
  - JWT does not store user info on server
  - Token stored client-side

## Tech Stack

- Node.js
- Express.js
- express-session
- jsonwebtoken



