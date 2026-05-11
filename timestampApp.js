const express = require('express');
const app = express();

// Helper function to format UTC date
function formatUTC(date) {
  return date.toUTCString();
}

// Helper function to check if date is valid
function isValidDate(date) {
  return date instanceof Date && !isNaN(date);
}

// Main timestamp API endpoint
app.get('/api/:date?', (req, res) => {
  const dateParam = req.params.date;
  
  // Handle empty date parameter - return current time
  if (!dateParam) {
    const now = new Date();
    return res.json({
      unix: now.getTime(),
      utc: formatUTC(now)
    });
  }
  
  let date;
  
  // Check if the parameter is a Unix timestamp (only digits)
  if (/^\d+$/.test(dateParam)) {
    // Convert Unix timestamp to date
    date = new Date(parseInt(dateParam));
  } else {
    // Try to parse as date string
    date = new Date(dateParam);
  }
  
  // Check if date is valid
  if (!isValidDate(date)) {
    return res.json({ error: "Invalid Date" });
  }
  
  // Return both unix and utc
  res.json({
    unix: date.getTime(),
    utc: formatUTC(date)
  });
});

// Root endpoint for testing
app.get('/', (req, res) => {
  res.send(`
    <h1>Timestamp Microservice</h1>
    <p>Usage:</p>
    <ul>
      <li><a href="/api">/api</a> - Current time</li>
      <li><a href="/api/2015-12-25">/api/2015-12-25</a> - Date string</li>
      <li><a href="/api/1451001600000">/api/1451001600000</a> - Unix timestamp</li>
    </ul>
    <p>Example responses:</p>
    <pre>
GET /api/2015-12-25
{
  "unix": 1451001600000,
  "utc": "Fri, 25 Dec 2015 00:00:00 GMT"
}

GET /api/1451001600000
{
  "unix": 1451001600000,
  "utc": "Fri, 25 Dec 2015 00:00:00 GMT"
}

GET /api
{
  "unix": 1703123456789,
  "utc": "Thu, 21 Dec 2023 15:24:16 GMT"
}
    </pre>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Timestamp microservice running on port ${PORT}`);
});
