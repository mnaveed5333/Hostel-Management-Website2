// src/pages/Home.jsx
import React from "react";
import Slider from "../components/Slider";
import { Link } from "react-router-dom";
import Gallery from "./Gallery";
import {
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaShieldAlt,
  FaWifi,
  FaUtensils,
  FaBed,
  FaDumbbell,
  FaPhoneVolume,
} from "react-icons/fa";

const Home = () => {
  return (
    <div>
      {/* Hero Slider */}
      <div className="mb-12">
        <Slider />
      </div>

      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <section className="mb-20 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">The Best Hostel</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We provide{" "}
            <span className="font-semibold">
              comfortable, safe, and affordable
            </span>
            accommodation for students. A place where you feel at home, focus on
            your studies, and build lifelong friendships.
          </p>
        </section>

        {/* Features Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Hostel?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaShieldAlt className="text-blue-600 text-5xl" />,
                title: "24/7 Security",
                desc: "CCTV surveillance and security personnel ensure your safety at all times.",
              },
              {
                icon: <FaWifi className="text-green-600 text-5xl" />,
                title: "High-Speed Internet",
                desc: "Fast and reliable WiFi throughout the hostel for your study needs.",
              },
              {
                icon: <FaUtensils className="text-orange-600 text-5xl" />,
                title: "Nutritious Meals",
                desc: "Healthy, hygienic, and delicious meals served daily.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
              >
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <Gallery />

        {/* Quick Links */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Explore Our Hostel
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Link
              to="/accommodation"
              className="bg-blue-50 hover:bg-blue-100 rounded-xl p-8 text-center shadow-md transition"
            >
              <FaBed className="text-blue-600 text-4xl mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-800">Accommodation</h3>
            </Link>

            <Link
              to="/Services"
              className="bg-green-50 hover:bg-green-100 rounded-xl p-8 text-center shadow-md transition"
            >
              <FaShieldAlt className="text-green-600 text-4xl mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-800">Services</h3>
            </Link>

            <Link
              to="/Booking"
              className="bg-red-50 hover:bg-red-100 rounded-xl p-8 text-center shadow-md transition"
            >
              <FaPhoneVolume className="text-red-600 text-4xl mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-800">Contact Us</h3>
            </Link>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What Our Students Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The hostel provides a perfect environment for studying. The facilities are excellent and the staff is very supportive.",
                name: "Ahmed Raza (Lahore)",
                role: "Engineering Student",
                img: "https://randomuser.me/api/portraits/men/32.jpg",
                stars: 4.5,
              },
              {
                text: "Best hostel experience! The staff is cooperative, and the study environment is peaceful.",
                name: "Muhammad Bilal (Karachi)",
                role: "Medical Student",
                img: "https://randomuser.me/api/portraits/men/36.jpg",
                stars: 5,
              },
              {
                text: "Safe and comfortable hostel for boys. Internet speed is also fast, which helps in studies.",
                name: "Hamza Khan (Islamabad)",
                role: "BBA Student",
                img: "https://randomuser.me/api/portraits/men/40.jpg",
                stars: 4,
              },
              {
                text: "Very friendly staff, and the food is hygienic. I feel like home here.",
                name: "Ali Hassan (Faisalabad)",
                role: "Computer Science Student",
                img: "https://randomuser.me/api/portraits/men/45.jpg",
                stars: 5,
              },
              {
                text: "Peaceful environment, perfect for studies. Highly recommended.",
                name: "Zeeshan Malik (Rawalpindi)",
                role: "Law Student",
                img: "https://randomuser.me/api/portraits/men/50.jpg",
                stars: 4.5,
              },
              {
                text: "Rooms are clean and well-maintained. Internet speed is great too.",
                name: "Usman Tariq (Multan)",
                role: "Commerce Student",
                img: "https://randomuser.me/api/portraits/men/55.jpg",
                stars: 4,
              },
              {
                text: "I like the discipline and safety measures here. Parents are also satisfied.",
                name: "Imran Shah (Sialkot)",
                role: "Pre-Med Student",
                img: "https://randomuser.me/api/portraits/men/60.jpg",
                stars: 5,
              },
              {
                text: "Best hostel I have stayed in. The mess food is excellent.",
                name: "Noman Iqbal (Hyderabad)",
                role: "IT Student",
                img: "https://randomuser.me/api/portraits/men/65.jpg",
                stars: 4.5,
              },
              {
                text: "I never feel homesick here. Everyone is cooperative and caring.",
                name: "Saqib Ali (Peshawar)",
                role: "Pharmacy Student",
                img: "https://randomuser.me/api/portraits/men/70.jpg",
                stars: 5,
              },
              {
                text: "Affordable and well-managed hostel with modern facilities.",
                name: "Danish Ahmed (Quetta)",
                role: "MBA Student",
                img: "https://randomuser.me/api/portraits/men/75.jpg",
                stars: 4,
              },
            ].map((review, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <p className="text-gray-600 mb-4 italic">"{review.text}"</p>
                <div className="flex justify-center mb-4">
                  {Array.from({ length: 5 }, (_, i) => {
                    if (i + 1 <= Math.floor(review.stars))
                      return <FaStar key={i} className="text-yellow-500" />;
                    if (i < review.stars)
                      return <FaStarHalfAlt key={i} className="text-yellow-500" />;
                    return <FaRegStar key={i} className="text-yellow-500" />;
                  })}
                </div>
                <div className="flex items-center">
                  <img
                    src={review.img}
                    alt={review.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                    <p className="text-gray-500 text-sm">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp Contact Button */}
          
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 text-center mb-20 shadow-xl">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Book your stay today and become part of our vibrant student
            community. Limited rooms available for the upcoming academic year.
          </p>
         <div className="flex justify-center mt-12">
            <h1 className="bg-red-300 text-white font-bold text-2xl p-4 rounded-3xl hover:bg-green-300"><Link to={'/Booking'}>Contact Us</Link></h1>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
