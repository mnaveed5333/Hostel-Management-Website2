// pages/Facilities.jsx
import React from 'react';

const Facilities = () => {
  const facilities = [
    {
      icon: 'fa-wifi',
      title: 'High-Speed WiFi',
      description: 'Fast and reliable internet connection throughout the hostel for all your study and entertainment needs.'
    },
    {
      icon: 'fa-utensils',
      title: 'Mess Facility',
      description: 'Nutritious and hygienic meals served three times a day with varied menu options.'
    },
    {
      icon: 'fa-tv',
      title: 'Common TV Room',
      description: 'Large screen TV with cable connection for entertainment and relaxation.'
    },
    {
      icon: 'fa-parking',
      title: 'Secure Parking',
      description: 'Dedicated parking area for bicycles and two-wheelers with security surveillance.'
    },
    {
      icon: 'fa-fan',
      title: 'Air Conditioning',
      description: 'Air-conditioned common areas and optional AC rooms available at additional cost.'
    },
    {
      icon: 'fa-tshirt',
      title: 'Laundry Service',
      description: 'Weekly laundry service to keep your clothes clean and fresh.'
    },
    {
      icon: 'fa-shield-alt',
      title: '24/7 Security',
      description: 'Round-the-clock security personnel and CCTV surveillance for your safety.'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Hostel Facilities</h1>
      
      <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
        We provide a wide range of facilities to ensure our residents have a comfortable and productive stay. 
        Our amenities are designed to meet all your daily needs and enhance your hostel experience.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {facilities.map((facility, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-blue-600 text-4xl mb-4">
              <i className={`fas ${facility.icon}`}></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{facility.title}</h3>
            <p className="text-gray-600">{facility.description}</p>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Study Facilities</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="text-green-500 text-xl mr-4 mt-1">
                <i className="fas fa-book"></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Study Rooms</h3>
                <p className="text-gray-600">Quiet, well-lit study rooms with individual desks and charging points.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="text-green-500 text-xl mr-4 mt-1">
                <i className="fas fa-desktop"></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Computer Lab</h3>
                <p className="text-gray-600">Fully equipped computer lab with high-speed internet and printing facilities.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="text-green-500 text-xl mr-4 mt-1">
                <i className="fas fa-chalkboard"></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Group Study Areas</h3>
                <p className="text-gray-600">Dedicated spaces for group discussions and collaborative projects.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Recreational Facilities</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="text-red-500 text-xl mr-4 mt-1">
                <i className="fas fa-table-tennis"></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Indoor Games</h3>
                <p className="text-gray-600">Table tennis, carrom, chess, and other indoor games available.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="text-red-500 text-xl mr-4 mt-1">
                <i className="fas fa-basketball-ball"></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Sports Ground</h3>
                <p className="text-gray-600">Outdoor space for basketball, badminton, and other sports activities.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="text-red-500 text-xl mr-4 mt-1">
                <i className="fas fa-tv"></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Entertainment Room</h3>
                <p className="text-gray-600">Large screen TV with streaming services for movie nights and sports events.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Facilities;