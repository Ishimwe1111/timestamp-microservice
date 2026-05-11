const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .catch(err => console.log('MongoDB connection error (expected for placeholder URI):', err.message));

const app = express();

// Body parser middleware to handle form data
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files and the HTML form
app.get('/', function(req, res) {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// GET route for /name (for compatibility with tests)
app.get('/name', function(req, res) {
  const firstName = req.query.first || 'Guest';
  const lastName = req.query.last || 'User';
  
  res.json({name: firstName + ' ' + lastName});
});

// POST route to handle form submission
app.post('/name', function(req, res) {
  const firstName = req.body.first;
  const lastName = req.body.last;
  
  res.json({name: firstName + ' ' + lastName});
});

module.exports = app;