import React from "react";
import {
  FaHome,
  FaMoneyBillWave,
  FaStar,
  FaChartPie,
  FaCheckCircle,
  FaUtensils,
  FaWifi,
  FaBroom,
  FaTshirt,
  FaBolt,
} from "react-icons/fa";
import { MdBedroomChild, MdOutlineSecurity } from "react-icons/md";
import { GiVacuumCleaner, GiClothes } from "react-icons/gi";

const Rents = () => {
  const roomTypes = [
    { type: "Full Room", price: 20000, deposit: 5000 },
    { type: "2 Seater", price: 10000, deposit: 3000, perSeat: true },
    { type: "3 Seater", price: 7000, deposit: 3000, perSeat: true },
    { type: "4 Seater", price: 6000, deposit: 2000, perSeat: true },
    { type: "5 Seater", price: 5000, deposit: 2000, perSeat: true },
  ];

  const additionalCosts = [
    "11,000 Rs per person (Food)",
    "3,000 Rs per seat (Laundry, Cleaning, Electricity, High-Speed WiFi)",
    "Security is refundable",
  ];

  const services = [
    { name: "Lunch & Dinner (Mess food)", icon: <FaUtensils /> },
    { name: "Room Cleaning", icon: <GiVacuumCleaner /> },
    { name: "Laundry Service", icon: <GiClothes /> },
    { name: "Electricity", icon: <FaBolt /> },
    { name: "High Speed WiFi", icon: <FaWifi /> },
  ];

  return (
    <div className="container mx-auto px-6 py-16 max-w-6xl">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16 flex items-center justify-center gap-3">
        <FaHome className="text-blue-600" /> Hostel Rent & Services
      </h1>

      {/* Room Rent Table */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <MdBedroomChild className="text-blue-600" /> Room Rent Structure
        </h2>
        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-6 py-3">Room Type</th>
                <th className="px-6 py-3 text-right">Monthly Rent</th>
                <th className="px-6 py-3 text-right">Security Deposit</th>
              </tr>
            </thead>
            <tbody>
              {roomTypes.map((room, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="px-6 py-4 font-medium">{room.type}</td>
                  <td className="px-6 py-4 text-right">
                    Rs.{room.price.toLocaleString()}{" "}
                    {room.perSeat ? "/ seat" : ""}
                  </td>
                  <td className="px-6 py-4 text-right">
                    Rs.{room.deposit.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Costs */}
      <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8 mb-16 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <FaMoneyBillWave className="text-green-600 text-2xl" /> Additional
          Costs
        </h2>
        <ul className="space-y-3">
          {additionalCosts.map((cost, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-gray-700 text-lg"
            >
              <FaCheckCircle className="text-green-500" /> {cost}
            </li>
          ))}
        </ul>
      </div>

      
      {/* Rent Calculation Example */}
      <div className="bg-white rounded-2xl shadow-lg p-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <FaChartPie className="text-purple-600" /> Rent Calculation Example
        </h2>
        <div className="bg-gray-50 rounded-xl p-6">
          <p className="text-gray-700 mb-4 text-lg">
            For a{" "}
            <span className="font-semibold text-blue-600">2 Seater Room</span>{" "}
            with <span className="font-semibold text-blue-600">Mess Food</span>:
          </p>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-700">
              <span>Room Rent:</span>
              <span className="font-medium">Rs. 10,000</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Mess Food:</span>
              <span className="font-medium">Rs. 11,000</span>
            </div>
            <div className="flex justify-between border-t border-gray-300 pt-3 font-bold text-lg text-gray-800">
              <span>Total Monthly Charge:</span>
              <span className="text-green-600">Rs. 21,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Security Note */}
      <div className="text-center mt-12 text-gray-600 flex items-center justify-center gap-2">
        <MdOutlineSecurity className="text-red-500 text-xl" />
        <p className="text-sm">
          Security deposits are fully refundable upon room handover.
        </p>
      </div>
    </div>
  );
};

export default Rents;
