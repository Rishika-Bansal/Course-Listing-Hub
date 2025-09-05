// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Campalin Course Hub</h1>
      <p className="mb-4">Learn programming from the best! Get certified too.</p>
      <Link to="/courses" className="bg-blue-600 text-white px-4 py-2 rounded">Explore Courses</Link>
    </div>
  );
}

export default Home;
