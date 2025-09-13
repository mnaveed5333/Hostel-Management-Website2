// components/Navbar.jsx
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">The Best Hostel</Link>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-6">
            <NavLink to="/" className={({ isActive }) => isActive ? "border-b-2 border-white transition-all" : "text-white"}>Home</NavLink>
            <NavLink to="/accommodation" className={({ isActive }) => isActive ? "border-b-2 border-white transition-all" : "text-white"}>Accommodation</NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? "border-b-2 border-white transition-all" : "text-white"}>Services</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "border-b-2 border-white transition-all" : "text-white"}>About</NavLink>
            <NavLink to="/rents" className={({ isActive }) => isActive ? "border-b-2 border-white transition-all" : "text-white"}>Rents</NavLink>
            <NavLink to="/booking" className={({ isActive }) => isActive ? "border-b-2 border-white transition-all" : "text-white"}>Booking</NavLink>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <NavLink to="/" className={({ isActive }) => isActive ? "border-b-2 w-fit border-white transition-all" : "text-white"}>Home</NavLink>
              <NavLink to="/accommodation" className={({ isActive }) => isActive ? "border-b-2 w-fit border-white transition-all" : "text-white"}>Accommodation</NavLink>
              <NavLink to="/services" className={({ isActive }) => isActive ? "border-b-2 w-fit border-white transition-all" : "text-white"}>Services</NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? "border-b-2 w-fit border-white transition-all" : "text-white"}>About</NavLink>
              <NavLink to="/rents" className={({ isActive }) => isActive ? "border-b-2 w-fit border-white transition-all" : "text-white"}>Rents</NavLink>
              <NavLink to="/booking" className={({ isActive }) => isActive ? "border-b-2 w-fit border-white transition-all" : "text-white"}>Booking</NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;