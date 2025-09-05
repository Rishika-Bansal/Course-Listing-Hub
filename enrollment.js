// models/Enrollment.js
const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  studentName: String,
  email: String,
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  },
  completed: Boolean
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);
