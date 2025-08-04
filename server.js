// backend/server.js

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./routes/db'); // Import connection function
const codeRoutes = require('./routes/codeRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB(); // Call the function

// Routes
app.use('/api/codes', codeRoutes);

app.get('/', (req, res) => {
  res.send('🚀 Backend is running! Use /api/codes to interact with the API.');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
