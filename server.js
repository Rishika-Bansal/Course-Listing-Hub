require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.urlencoded({ extended: true })); // To parse form POST data
app.use(express.json()); // For JSON payloads
app.use(express.static(path.join(__dirname, 'public'))); // Serve HTML, CSS, etc.

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI || 'your-mongodb-connection-string', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Models
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const Certificate = require('./models/Certificate');

// Routes
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

app.post('/api/certificate', async (req, res) => {
  const { email, courseId } = req.body;
  try {
    const cert = await Certificate.findOne({ email, courseId });
    if (!cert) {
      return res.status(404).json({ error: 'Certificate not found' });
    }
    res.json(cert);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Enroll Action Route (HTML Form Handler)
app.post('/enroll-action', async (req, res) => {
  const { studentName, email, courseId } = req.body;

  try {
    const enrollment = new Enrollment({ studentName, email, courseId });
    await enrollment.save();

    res.send(`
      <html>
        <head><title>Enrollment Success</title></head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 40px;">
          <h1>✅ Enrollment Successful</h1>
          <p>Thank you, <strong>${studentName}</strong>, for enrolling in <strong>${courseId}</strong>.</p>
          <p><a href="/index.html">Go back to Home</a></p>
        </body>
      </html>
    `);
  } catch (err) {
    console.error(err);
    res.status(500).send(`
      <html>
        <head><title>Error</title></head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 40px;">
          <h1>❌ Enrollment Failed</h1>
          <p>Something went wrong. Please try again later.</p>
          <p><a href="/enroll.html">Try Again</a></p>
        </body>
      </html>
    `);
  }
});

// Fallback for 404
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
