// pages/Services.jsx
import React from "react";
import {
  FaBroom,
  FaUtensils,
  FaTshirt,
  FaShieldAlt,
  FaWifi,
  FaTools,
  FaTv,
  FaBed,
  FaParking,
  FaBookReader,
  FaShuttleVan,
  FaDumbbell,
} from "react-icons/fa";
import { MdFoodBank } from "react-icons/md";

const Services = () => {
  const services = [
    {
      icon: <FaBroom />,
      title: "Room Cleaning",
      description: "Daily room cleaning to maintain hygiene and comfort.",
    },
    {
      icon: <FaUtensils />,
      title: "Quality Food",
      description: "Nutritious and delicious meals prepared fresh every day.",
    },
    {
      icon: <FaTshirt />,
      title: "Laundry",
      description: "Weekly laundry services for all residents.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Security",
      description: "24/7 CCTV surveillance and on-site guards for safety.",
    },
    {
      icon: <FaWifi />,
      title: "High Speed WiFi",
      description: "Unlimited high-speed internet for seamless connectivity.",
    },
    {
      icon: <MdFoodBank />,
      title: "Food Mess",
      description: "Well-organized mess with healthy dining facilities.",
    },
    {
      icon: <FaTools />,
      title: "Maintenance",
      description: "Quick maintenance support for rooms and facilities.",
    },
    {
      icon: <FaTv />,
      title: "LED Screen",
      description: "Entertainment facilities with shared LED screens.",
    },
    {
      icon: <FaBed />,
      title: "Beds and Mattress",
      description: "Comfortable beds and quality mattresses for sound sleep.",
    },
    // New Services
    {
      icon: <FaParking />,
      title: "Parking Facility",
      description: "Safe and secure parking space for residents’ vehicles.",
    },
    {
      icon: <FaBookReader />,
      title: "Study Rooms",
      description: "Quiet and well-equipped study areas for students.",
    },
    {
      icon: <FaShuttleVan />,
      title: "Shuttle Service",
      description: "Pick and drop services to nearby universities and stops.",
    },
    
  ];

  const additionalServices = [
    "Package reception and holding",
    "Bicycle storage",
    "Guest rooms (for visiting parents)",
    "Recreational activities",
    "Academic support groups",
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Our Services
      </h1>

      <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
        We offer a comprehensive range of services to make your stay comfortable
        and productive. Our dedicated staff works round the clock to ensure all
        your needs are met.
      </p>

      {/* Main Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white flex flex-col items-center rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
          >
            <div className="text-blue-600 text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>

      {/* Additional Services */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Additional Services
          </h2>
          <ul className="space-y-4">
            {additionalServices.map((service, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 text-xl mr-3">✔</span>
                <span className="text-gray-600">{service}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-start">
          <img
            src="https://images.unsplash.com/photo-1705573369572-e30d26006707?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGhvc3RlbHxlbnwwfHwwfHx8MA%3D%3D"
            alt="Hostel Services"
            className="rounded-xl shadow-md w-full h-[400px] "
          />
        </div>
      </div> 
    </div>
  );
};

export default Services;
