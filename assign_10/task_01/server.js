const express = require('express');
const app = express();

// PORT (important for deployment)
const PORT = process.env.PORT || 3000;

// ✅ Logging Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ✅ Routes
app.get('/', (req, res) => {
  res.send("Application Deployed Successfully");
});

app.get('/status', (req, res) => {
  res.json({
    status: "running",
    environment: process.env.NODE_ENV || "production"
  });
});

// ✅ NEW: /info route
app.get('/info', (req, res) => {
  res.json({
    name: "Deployment App",
    version: "1.0.0",
    author: "Madhura Bhaskare" // 👈 put your name
  });
});

// ✅ 404 Error Handling
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});