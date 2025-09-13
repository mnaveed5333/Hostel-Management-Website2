import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { FaWhatsapp, FaWhatsappSquare } from "react-icons/fa";
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Accommodation from './pages/Accommodation';
import Gallery from './pages/Gallery';
import Rents from './pages/Rents';
import Facilities from './pages/Facilities';
import Location from './pages/Location';
import Booking from './pages/Booking';
import Payments from './pages/Payments';
import FeesSubmission from './pages/FeesSubmission';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <a
        href="https://wa.me/923405542097"   // 👈 Replace with your number
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsappSquare className="fixed bottom-7 right-7 text-green-500 z-100 text-[50px] " />
      </a>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/rents" element={<Rents />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/location" element={<Location />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/fees-submission" element={<FeesSubmission />} />
        </Routes>
        <Footer />        
      </div>
    </Router>
  );
}

export default App;