// pages/FeesSubmission.jsx
import React, { useState } from 'react';

const FeesSubmission = () => {
  const [feesData, setFeesData] = useState({
    studentId: '',
    name: '',
    roomNumber: '',
    semester: '',
    feesType: '',
    amount: '',
    transactionProof: null
  });

  const feesTypes = [
    { id: 'rent', name: 'Monthly Rent' },
    { id: 'security', name: 'Security Deposit' },
    { id: 'meal', name: 'Meal Plan' },
    { id: 'laundry', name: 'Laundry Service' },
    { id: 'other', name: 'Other Charges' }
  ];

  const handleChange = (e) => {
    if (e.target.name === 'transactionProof') {
      setFeesData({
        ...feesData,
        [e.target.name]: e.target.files[0]
      });
    } else {
      setFeesData({
        ...feesData,
        [e.target.name]: e.target.value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle fees submission here
    alert('Fees submission details received!');
    setFeesData({
      studentId: '',
      name: '',
      roomNumber: '',
      semester: '',
      feesType: '',
      amount: '',
      transactionProof: null
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Fees Submission</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Submit Fees Details</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="studentId" className="block text-gray-700 mb-2">Student ID</label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                value={feesData.studentId}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="name" className="block text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={feesData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="roomNumber" className="block text-gray-700 mb-2">Room Number</label>
                <input
                  type="text"
                  id="roomNumber"
                  name="roomNumber"
                  value={feesData.roomNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="semester" className="block text-gray-700 mb-2">Semester</label>
                <input
                  type="text"
                  id="semester"
                  name="semester"
                  value={feesData.semester}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="feesType" className="block text-gray-700 mb-2">Fees Type</label>
                <select
                  id="feesType"
                  name="feesType"
                  value={feesData.feesType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Fees Type</option>
                  {feesTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="amount" className="block text-gray-700 mb-2">Amount (₹)</label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={feesData.amount}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="transactionProof" className="block text-gray-700 mb-2">Transaction Proof</label>
              <input
                type="file"
                id="transactionProof"
                name="transactionProof"
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-sm text-gray-500 mt-2">Upload screenshot or receipt of payment</p>
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
            >
              Submit Fees Details
            </button>
          </form>
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Fees Structure</h2>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left">Fees Type</th>
                  <th className="py-3 px-4 text-right">Amount (₹)</th>
                  <th className="py-3 px-4 text-left">Frequency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Security Deposit</td>
                  <td className="py-3 px-4 text-right">5,000</td>
                  <td className="py-3 px-4">One-time (refundable)</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Single Room Rent</td>
                  <td className="py-3 px-4 text-right">5,000</td>
                  <td className="py-3 px-4">Monthly</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Double Room Rent</td>
                  <td className="py-3 px-4 text-right">8,000</td>
                  <td className="py-3 px-4">Monthly</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Dormitory (4-bed)</td>
                  <td className="py-3 px-4 text-right">3,000</td>
                  <td className="py-3 px-4">Monthly</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Dormitory (6-bed)</td>
                  <td className="py-3 px-4 text-right">2,500</td>
                  <td className="py-3 px-4">Monthly</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Meal Plan</td>
                  <td className="py-3 px-4 text-right">3,000</td>
                  <td className="py-3 px-4">Monthly</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Important Notes</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Fees should be paid by the 5th of every month</li>
              <li>Late payment will incur a fine of ₹100 per day</li>
              <li>Keep transaction proof for future reference</li>
              <li>Receipts will be issued within 3 working days</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-100 rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Payment History</h2>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left">Date</th>
                <th className="py-3 px-4 text-left">Fees Type</th>
                <th className="py-3 px-4 text-right">Amount (₹)</th>
                <th className="py-3 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="py-3 px-4">15 Aug 2023</td>
                <td className="py-3 px-4">Monthly Rent</td>
                <td className="py-3 px-4 text-right">5,000</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 py-1 px-3 rounded-full text-sm">Paid</span>
                </td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-3 px-4">15 Jul 2023</td>
                <td className="py-3 px-4">Monthly Rent</td>
                <td className="py-3 px-4 text-right">5,000</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 py-1 px-3 rounded-full text-sm">Paid</span>
                </td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-3 px-4">15 Jun 2023</td>
                <td className="py-3 px-4">Monthly Rent</td>
                <td className="py-3 px-4 text-right">5,000</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 py-1 px-3 rounded-full text-sm">Paid</span>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4">01 Jun 2023</td>
                <td className="py-3 px-4">Security Deposit</td>
                <td className="py-3 px-4 text-right">5,000</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 py-1 px-3 rounded-full text-sm">Paid</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FeesSubmission;