// pages/About.jsx
import React from "react";
import { FaHome, FaGraduationCap, FaUsers } from "react-icons/fa";

const About = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-12 tracking-tight">
        About Our Hostel
      </h1>

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Our Story
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Established in 2005, <span className="font-semibold">The Best Hostel</span> has
            been providing affordable, safe, and comfortable living spaces
            for students for over 15 years. We know that a peaceful and
            supportive environment is key to academic success.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Our hostel is just <span className="font-semibold">10 minutes</span> from the
            university, with convenient access to transport, shopping
            centers, and recreational facilities.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We are proud of our diverse community, where students from all
            across Pakistan live, learn, and grow together in a vibrant and
            welcoming atmosphere.
          </p>
        </div>
        <div className="relative group">
          <img
            src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Hostel Common Area"
            className="rounded-2xl shadow-xl transform group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-green-300 opacity-20 rounded-2xl blur-xl group-hover:opacity-40 transition duration-500"></div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl p-12 mb-20 shadow-md">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Our Mission & Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-blue-600 text-5xl mb-4 mx-auto">
              <FaHome />
            </div>
            <h3 className="text-xl font-semibold mb-3">Home Away From Home</h3>
            <p className="text-gray-600">
              A warm, safe, and welcoming place for every student.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-green-600 text-5xl mb-4 mx-auto">
              <FaGraduationCap />
            </div>
            <h3 className="text-xl font-semibold mb-3">Academic Support</h3>
            <p className="text-gray-600">
              Facilities and environment designed to help you study better.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-purple-600 text-5xl mb-4 mx-auto">
              <FaUsers />
            </div>
            <h3 className="text-xl font-semibold mb-3">Community Building</h3>
            <p className="text-gray-600">
              Building friendships, collaboration, and lifelong connections.
            </p>
          </div>
        </div>
      </div>

      {/* Management Team */}
      <div>
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Hostel Management
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Manager */}
          <div className="text-center group">
            <img
              src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              alt="Manager"
              className="w-36 h-36 rounded-full mx-auto mb-4 object-cover shadow-md group-hover:scale-105 transition duration-300"
            />
            <h3 className="text-xl font-semibold">Ahmed Khan</h3>
            <p className="text-blue-600">Hostel Manager</p>
          </div>

          {/* Warden */}
          <div className="text-center group">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              alt="Warden"
              className="w-36 h-36 rounded-full mx-auto mb-4 object-cover shadow-md group-hover:scale-105 transition duration-300"
            />
            <h3 className="text-xl font-semibold">Ayesha Malik</h3>
            <p className="text-blue-600">Head Warden</p>
          </div>

          {/* Chef */}
          <div className="text-center group">
            <img
              src="https://th.bing.com/th/id/OIP.2sHu1EpC-cgZvn5yhjlf5AAAAA?w=184&h=261&c=7&r=0&o=7&pid=1.7&rm=3"
              alt="Chef"
              className="w-36 h-36 rounded-full mx-auto mb-4 object-cover shadow-md group-hover:scale-105 transition duration-300"
            />
            <h3 className="text-xl font-semibold">Imran Ali</h3>
            <p className="text-blue-600">Head Chef</p>
          </div>

          {/* Security Head */}
          <div className="text-center group">
            <img
              src="https://th.bing.com/th/id/OIP.R6-w4UhmFgPGwFBYrucxBAAAAA?w=184&h=276&c=7&r=0&o=5&pid=1.7"
              alt="Security Head"
              className="w-36 h-36 rounded-full mx-auto mb-4 object-cover shadow-md group-hover:scale-105 transition duration-300"
            />
            <h3 className="text-xl font-semibold">Bilal Ahmed</h3>
            <p className="text-blue-600">Security Head</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
