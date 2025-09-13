// pages/Booking.jsx
import React, { useState } from 'react';

const Booking = () => {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: '',
    checkInDate: '',
    duration: '6',
    message: ''
  });

  const roomTypes = [
    { id: 'single', name: 'Single Room' },
    { id: 'double', name: 'Double Room' },
    { id: 'dorm4', name: '4-Bed Dormitory' },
    { id: 'dorm6', name: '6-Bed Dormitory' }
  ];

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle booking submission here
    alert('Booking request submitted! We will contact you shortly.');
    setBookingData({
      name: '',
      email: '',
      phone: '',
      roomType: '',
      checkInDate: '',
      duration: '6',
      message: ''
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Book Your Stay</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Booking Form</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={bookingData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={bookingData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={bookingData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="roomType" className="block text-gray-700 mb-2">Room Type</label>
                <select
                  id="roomType"
                  name="roomType"
                  value={bookingData.roomType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Room Type</option>
                  {roomTypes.map(room => (
                    <option key={room.id} value={room.id}>{room.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="checkInDate" className="block text-gray-700 mb-2">Expected Check-in Date</label>
                <input
                  type="date"
                  id="checkInDate"
                  name="checkInDate"
                  value={bookingData.checkInDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="duration" className="block text-gray-700 mb-2">Duration of Stay</label>
              <select
                id="duration"
                name="duration"
                value={bookingData.duration}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="6">6 months</option>
                <option value="12">12 months</option>
                <option value="24">24 months</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-gray-700 mb-2">Additional Message</label>
              <textarea
                id="message"
                name="message"
                value={bookingData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
            >
              Submit Booking Request
            </button>
          </form>
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Booking Information</h2>
          
          <div className="bg-blue-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Booking Process</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Fill out the booking form with your details</li>
              <li>Our team will contact you within 24 hours</li>
              <li>Visit the hostel for a tour (optional)</li>
              <li>Submit required documents and security deposit</li>
              <li>Complete the admission formalities</li>
              <li>Move in on your selected date</li>
            </ol>
          </div>
          
          <div className="bg-gray-100 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Required Documents</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>ID proof (Aadhaar Card, Passport, or Driver's License)</li>
              <li>University/College ID card</li>
              <li>Passport size photographs (2 copies)</li>
              <li>Guardian's ID proof (if applicable)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;