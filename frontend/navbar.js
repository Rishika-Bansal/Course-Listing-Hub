// frontend/src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-800 text-white px-6 py-4 flex justify-between">
      <h1 className="text-2xl font-bold">Campalin Course Hub</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/enroll">Enroll</Link>
        <Link to="/certificate">Certificate</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;

