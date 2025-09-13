// pages/Accommodation.jsx
import React from "react";
import {
  FaWifi,
  FaBath,
  FaBed,
  FaLock,
  FaBolt,
  FaWhatsapp,
  FaSmokingBan,
  FaUtensils,
  FaMoneyBillWave,
  FaUsersSlash,
} from "react-icons/fa";
import { MdChair, MdCleaningServices, MdPolicy } from "react-icons/md";
import { GiBunkBeds, GiClothes, GiBookshelf, GiScrollQuill } from "react-icons/gi";
import { BiHomeSmile } from "react-icons/bi";
import { RiPushpin2Fill } from "react-icons/ri";

const Accommodation = () => {
  const roomTypes = [
    {
      id: 1,
      type: "Single Room",
      price: 5000,
      available: 5,
      capacity: "1 Person",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      amenities: [
        { name: "Attached Bathroom", icon: <FaBath /> },
        { name: "Study Table", icon: <MdChair /> },
        { name: "WiFi", icon: <FaWifi /> },
        { name: "Cupboard", icon: <FaLock /> },
        { name: "24/7 Electricity", icon: <FaBolt /> },
      ],
    },
    {
      id: 2,
      type: "Double Room",
      price: 8000,
      available: 3,
      capacity: "2 Persons",
      image:
        "https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      amenities: [
        { name: "Attached Bathroom", icon: <FaBath /> },
        { name: "Two Study Tables", icon: <MdChair /> },
        { name: "WiFi", icon: <FaWifi /> },
        { name: "Two Cupboards", icon: <FaLock /> },
        { name: "Ceiling Fan", icon: <FaBolt /> },
      ],
    },
    {
      id: 3,
      type: "Dormitory (4-bed)",
      price: 3000,
      available: 10,
      capacity: "4 Persons",
      image: "/OIP.webp",
      amenities: [
        { name: "Shared Bathroom", icon: <FaBath /> },
        { name: "Individual Lockers", icon: <FaLock /> },
        { name: "WiFi", icon: <FaWifi /> },
        { name: "Common Study Area", icon: <GiBookshelf /> },
        { name: "Daily Cleaning", icon: <MdCleaningServices /> },
      ],
    },
    {
      id: 4,
      type: "Dormitory (6-bed)",
      price: 2500,
      available: 8,
      capacity: "6 Persons",
      image:
        "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      amenities: [
        { name: "Shared Bathroom", icon: <FaBath /> },
        { name: "Individual Lockers", icon: <FaLock /> },
        { name: "WiFi", icon: <FaWifi /> },
        { name: "Common Study Area", icon: <GiBunkBeds /> },
        { name: "Laundry Service", icon: <GiClothes /> },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
        <BiHomeSmile className="text-blue-600" /> Accommodation Options
      </h1>

      <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
        We provide comfortable and affordable accommodation for students. Choose
        from private or shared rooms, all equipped with essential amenities to
        make your stay stress-free and productive.
      </p>

      {/* Room Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {roomTypes.map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
          >
            <img
              src={room.image}
              alt={room.type}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              {/* Title + Price */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800">
                    {room.type}
                  </h3>
                  <p className="text-sm text-gray-500">{room.capacity}</p>
                </div>
                <span className="bg-blue-100 text-blue-800 py-1 px-3 rounded-full text-sm font-medium">
                  Rs.{room.price}/month
                </span>
              </div>

              {/* Availability */}
              <p
                className={`mb-4 font-medium ${
                  room.available > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {room.available > 0
                  ? `${room.available} rooms available`
                  : "Not available"}
              </p>

              {/* Amenities */}
              <h4 className="font-semibold text-gray-800 mb-2">Amenities:</h4>
              <ul className="grid grid-cols-2 gap-2 mb-6">
                {room.amenities.map((amenity, index) => (
                  <li
                    key={index}
                    className="flex items-center text-gray-600 text-sm"
                  >
                    <span className="text-green-500 mr-2">{amenity.icon}</span>
                    {amenity.name}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
                Book This Room
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Terms & Conditions */}
      <div className="bg-gray-100 rounded-xl p-8 shadow-md">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
          <GiScrollQuill className="text-gray-700" /> Terms & Conditions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Included in All Rooms
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <FaBed className="text-green-500 mr-2" /> Bed with mattress
              </li>
              <li className="flex items-center">
                <MdChair className="text-green-500 mr-2" /> Study table & chair
              </li>
              <li className="flex items-center">
                <FaLock className="text-green-500 mr-2" /> Wardrobe or locker
              </li>
              <li className="flex items-center">
                <FaWifi className="text-green-500 mr-2" /> Free WiFi
              </li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <MdPolicy className="text-blue-600" /> General Policies
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <RiPushpin2Fill className="text-gray-600 mr-2" /> Minimum stay: 6
                months
              </li>
              <li className="flex items-center">
                <FaMoneyBillWave className="text-green-600 mr-2" /> Security
                deposit: Rs.5000 (refundable)
              </li>
              <li className="flex items-center">
                <FaBolt className="text-yellow-500 mr-2" /> Rent includes
                electricity & water
              </li>
              <li className="flex items-center">
                <FaUtensils className="text-orange-500 mr-2" /> Meal plans
                available at extra cost
              </li>
              <li className="flex items-center">
                <FaUsersSlash className="text-red-500 mr-2" /> Visitors not
                allowed after 9 PM
              </li>
              <li className="flex items-center">
                <FaSmokingBan className="text-red-600 mr-2" /> No smoking or
                alcohol inside premises
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Interested in Booking?
        </h2>
        <p className="text-gray-600 mb-6">
          Contact us directly on WhatsApp for room reservations and details.
        </p>
        <a
          href="https://wa.me/923405542097"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg text-lg font-semibold transition"
        >
          <FaWhatsapp className="mr-2 text-xl" /> Chat on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default Accommodation;
