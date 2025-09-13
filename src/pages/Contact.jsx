// pages/Services.jsx
import React from 'react';

const Services = () => {
  const services = [
    {
      icon: 'fa-broom',
      title: 'Room Cleaning',
      description: 'Daily cleaning services for all rooms and common areas'
    },
    {
      icon: 'fa-utensils',
      title: 'Meal Plans',
      description: 'Nutritious and balanced meal options available'
    },
    {
      icon: 'fa-tshirt',
      title: 'Laundry',
      description: 'Weekly laundry services for all residents'
    },
    {
      icon: 'fa-book',
      title: 'Study Rooms',
      description: 'Quiet study areas with high-speed internet'
    },
    {
      icon: 'fa-shield-alt',
      title: 'Security',
      description: '24/7 security with CCTV surveillance'
    },
    {
      icon: 'fa-tools',
      title: 'Maintenance',
      description: 'Quick response maintenance team'
    }
  ];

  const additionalServices = [
    'Package reception and holding',
    'Bicycle storage',
    'Guest rooms (for visiting parents)',
    'Recreational activities',
    'Academic support groups'
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Services</h1>
      
      <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
        We offer a comprehensive range of services to make your stay comfortable and productive. 
        Our dedicated staff works round the clock to ensure all your needs are met.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-blue-600 text-4xl mb-4">
              <i className={`fas ${service.icon}`}></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Additional Services</h2>
          <ul className="space-y-4">
            {additionalServices.map((service, index) => (
              <li key={index} className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                <span className="text-gray-600">{service}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <img 
            src="/OIP.webp" 
            alt="Hostel Services" 
            className="rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Services;