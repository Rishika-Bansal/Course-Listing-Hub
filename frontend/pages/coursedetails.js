// src/pages/CourseDetail.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then(res => res.json())
      .then(data => setCourse(data));
  }, [id]);

  if (!course) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">{course.title}</h2>
      <p>{course.description}</p>
      <p>Language: {course.language}</p>
      <p>Duration: {course.duration}</p>
      <p>Price: ₹{course.price}</p>
      <p>Certificate: {course.certificate ? "Yes" : "No"}</p>
      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Enroll Now</button>
    </div>
  );
}

export default CourseDetail;
