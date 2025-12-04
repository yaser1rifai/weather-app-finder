const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Endpoint to get weather
app.get('/weather', async (req, res) => {
  const country = req.query.country;
  if (!country) return res.status(400).json({ error: 'Country is required' });

  const apiKey = '7f97e74ef23b418c97a155211230503'; // Replace with your key
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(country)}`;

  try {
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    if (error.response && error.response.data) {
      res.status(400).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Network error' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
