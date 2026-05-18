require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/user-auth-system';

// Connect to MongoDB
console.log(`Attempting to connect to MongoDB at: ${MONGODB_URI}`);
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully.');
    // Start Server only after DB connection is successful
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    console.error('\n---');
    console.error('CRITICAL ERROR: Failed to connect to the database.');
    console.error('If you are using a local MongoDB, ensure the mongod service is running.');
    console.error('If you do not have MongoDB installed locally, please use MongoDB Atlas.');
    console.error('Update the MONGODB_URI in your .env file with your Atlas connection string.');
    console.error('---\n');
    process.exit(1);
  });

// Set up EJS for templating
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session Configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

// Global variables for views (to handle flash messages simply without connect-flash for cleaner dependencies, though manual is fine too)
app.use((req, res, next) => {
  res.locals.user = req.session.userId ? { id: req.session.userId, name: req.session.userName } : null;
  
  // Custom simple flash message implementation
  res.locals.error = req.session.error;
  res.locals.success = req.session.success;
  delete req.session.error;
  delete req.session.success;
  next();
});

// Routes
app.use('/', authRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

