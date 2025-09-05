// src/pages/Enroll.js
import React, { useState } from 'react';

function Enroll() {
  const [form, setForm] = useState({ studentName: '', email: '', courseId: '', completed: false });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch('http://localhost:5000/api/enroll', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => setMessage(data.message));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Enroll in a Course</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input type="text" name="studentName" placeholder="Your Name" onChange={handleChange} className="border p-2 w-full" required />
        <input type="email" name="email" placeholder="Your Email" onChange={handleChange} className="border p-2 w-full" required />
        <input type="text" name="courseId" placeholder="Course ID" onChange={handleChange} className="border p-2 w-full" required />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Enroll</button>
        {message && <p className="text-green-700 mt-2">{message}</p>}
      </form>
    </div>
  );
}

export default Enroll;
