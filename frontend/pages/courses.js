// src/pages/Courses.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/courses')
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Courses</h2>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        {courses.map(course => (
          <div key={course._id} className="border p-4 rounded shadow">
            <h3 className="text-xl font-semibold">{course.title}</h3>
            <p>{course.description.substring(0, 100)}...</p>
            <p><strong>₹{course.price}</strong></p>
            <Link to={`/courses/${course._id}`} className="text-blue-600">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
