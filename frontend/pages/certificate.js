// src/pages/Certificate.js
import React, { useState } from 'react';

function Certificate() {
  const [form, setForm] = useState({ email: '', courseId: '' });
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch(`http://localhost:5000/api/certificate/${form.email}/${form.courseId}`)
      .then(res => {
        if (!res.ok) throw new Error('No certificate found');
        return res.json();
      })
      .then(data => {
        setCertificate(data);
        setError('');
      })
      .catch(err => {
        setCertificate(null);
        setError(err.message);
      });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Download Your Certificate</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input type="email" name="email" placeholder="Your Email" onChange={handleChange} className="border p-2 w-full" required />
        <input type="text" name="courseId" placeholder="Course ID" onChange={handleChange} className="border p-2 w-full" required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Get Certificate</button>
      </form>

      {certificate && (
        <div className="mt-6 border p-4 bg-gray-100">
          <h3 className="text-lg font-semibold mb-2">🎓 Certificate</h3>
          <p>{certificate.certificateText}</p>
          <p><strong>Issued By:</strong> {certificate.issuedBy}</p>
          <p><strong>Date:</strong> {certificate.date}</p>
        </div>
      )}
      {error && <p className="text-red-600 mt-4">{error}</p>}
    </div>
  );
}

export default Certificate;
