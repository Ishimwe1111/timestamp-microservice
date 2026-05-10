const express = require('express');
const bodyParser = require('body-parser');

const app = express();

// middleware
app.use(bodyParser.urlencoded({ extended: false }));

// homepage
app.get('/', function(req, res) {
  res.send('Hello Express');
});

// POST route
app.post('/name', function(req, res) {

  const firstName = req.body.first;
  const lastName = req.body.last;

  res.json({
    name: `${firstName} ${lastName}`
  });

});

module.exports = app;