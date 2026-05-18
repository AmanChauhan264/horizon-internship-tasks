const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.session.userId) {
    return next();
  }
  req.session.error = 'You must be logged in to view this page.';
  res.redirect('/login');
};

// Middleware to redirect logged in users away from auth pages
const isGuest = (req, res, next) => {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  next();
};

// Home route - redirect to dashboard if logged in, else login
router.get('/', (req, res) => {
  if (req.session.userId) {
    res.redirect('/dashboard');
  } else {
    res.redirect('/login');
  }
});

// GET Signup Page
router.get('/signup', isGuest, (req, res) => {
  res.render('signup', { title: 'Sign Up' });
});

// POST Signup Logic
router.post('/signup', isGuest, async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Basic validation
    if (!name || !email || !password) {
      req.session.error = 'Please fill in all fields.';
      return res.redirect('/signup');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.session.error = 'Email is already registered. Please login.';
      return res.redirect('/signup');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();
    
    req.session.success = 'Registration successful! You can now login.';
    res.redirect('/login');
    
  } catch (err) {
    console.error('Signup error:', err);
    req.session.error = 'An error occurred during registration.';
    res.redirect('/signup');
  }
});

// GET Login Page
router.get('/login', isGuest, (req, res) => {
  res.render('login', { title: 'Login' });
});

// POST Login Logic
router.post('/login', isGuest, async (req, res) => {
  const { email, password } = req.body;

  try {
    // Basic validation
    if (!email || !password) {
      req.session.error = 'Please fill in all fields.';
      return res.redirect('/login');
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      req.session.error = 'Invalid email or password.';
      return res.redirect('/login');
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.session.error = 'Invalid email or password.';
      return res.redirect('/login');
    }

    // Set session
    req.session.userId = user._id;
    req.session.userName = user.name;
    
    res.redirect('/dashboard');
    
  } catch (err) {
    console.error('Login error:', err);
    req.session.error = 'An error occurred during login.';
    res.redirect('/login');
  }
});

// GET Dashboard (Protected Route)
router.get('/dashboard', isAuthenticated, (req, res) => {
  res.render('dashboard', { title: 'Dashboard' });
});

// GET Logout
router.get('/logout', isAuthenticated, (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.redirect('/dashboard');
    }
    // Clear cookie
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
});

module.exports = router;
