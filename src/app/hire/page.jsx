"use client"

import { useState } from "react"

const HireCarPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    pickupLocation: "",
    dropoffLocation: "",
    pickupDate: "",
    returnDate: "",
    carType: "",
    specialRequests: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Hiring request submitted:", formData)
    alert("Your hire request has been submitted!")
  }

  return (
    <div className="container mx-auto px-4 pt-[80px] pb-10">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 text-black text-center">
        Hire a Car
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 md:p-10 max-w-3xl mx-auto space-y-6"
      >
        {/* Full Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
        </div>

        {/* Phone & Car Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
          <select
            name="carType"
            value={formData.carType}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full bg-white"
            required
          >
            <option value="">Select Car Type</option>
            <option value="sedan">Sedan</option>
            <option value="suv">SUV</option>
            <option value="van">Van</option>
            <option value="luxury">Luxury</option>
            <option value="pickup">Pickup</option>
          </select>
        </div>

        {/* Pickup & Dropoff Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="pickupLocation"
            placeholder="Pickup Location"
            value={formData.pickupLocation}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
          <input
            type="text"
            name="dropoffLocation"
            placeholder="Dropoff Location"
            value={formData.dropoffLocation}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
        </div>

        {/* Pickup & Return Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="date"
            name="pickupDate"
            value={formData.pickupDate}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
          <input
            type="date"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
        </div>

        {/* Special Requests */}
        <textarea
          name="specialRequests"
          placeholder="Special Requests (e.g. child seat, chauffeur...)"
          value={formData.specialRequests}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full h-32 resize-none"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-yellow-500 text-black font-semibold rounded-lg px-6 py-3 hover:bg-yellow-600 hover:shadow-xl hover:-translate-y-1 transform transition"
        >
          Submit Hire Request
        </button>
      </form>
    </div>
  )
}

export default HireCarPage
