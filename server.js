#!/usr/bin/env node

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());
app.use(express.json());

// In-memory user store
const users = [];

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', port: PORT });
});

// Signup
app.post('/api/signup', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log(`[SIGNUP] Received: ${email}`);

    if (!email || !password) {
      console.log('[SIGNUP] Missing email or password');
      return res.status(400).json({ message: 'Email and password required' });
    }

    if (password.length < 8) {
      console.log('[SIGNUP] Password too short');
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      console.log('[SIGNUP] Email already exists');
      return res.status(400).json({ message: 'Email already registered' });
    }

    console.log('[SIGNUP] Hashing password...');
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);

    console.log('[SIGNUP] User created, generating token...');
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('[SIGNUP] Success!');
    res.status(201).json({
      message: 'User created successfully',
      token,
      user: { id: newUser.id, email: newUser.email }
    });
  } catch (error) {
    console.error('[SIGNUP] ERROR:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message,
      details: error.stack
    });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log(`[LOGIN] Attempt: ${email}`);

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      console.log(`[LOGIN] User not found: ${email}`);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('[LOGIN] Comparing passwords...');
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      console.log('[LOGIN] Password mismatch');
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('[LOGIN] Generating token...');
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('[LOGIN] Success!');
    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, email: user.email }
    });
  } catch (error) {
    console.error('[LOGIN] ERROR:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message
    });
  }
});

// Protected route
app.get('/api/protected', (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ message: 'Access granted', user: decoded });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ 
    message: 'Server error',
    error: err.message 
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log(`║ 🚀 Server running on port ${PORT}        ║`);
  console.log('╚════════════════════════════════════════╝\n');
});

process.on('SIGINT', () => {
  console.log('\n[SERVER] Shutting down...');
  server.close(() => {
    console.log('[SERVER] Closed');
    process.exit(0);
  });
});
