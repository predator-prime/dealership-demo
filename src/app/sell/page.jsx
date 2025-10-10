"use client"

import { useState } from "react"

const SellCar = () => {
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    condition: "",
    price: "",
    description: "",
    images: [],
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleImageChange = (e) => {
    setFormData({ ...formData, images: [...formData.images, ...e.target.files] })
  }

  const removeImage = (index) => {
    const updatedImages = [...formData.images]
    updatedImages.splice(index, 1)
    setFormData({ ...formData, images: updatedImages })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitting car data:", formData)
    alert("Car submitted! (This is just a demo, no backend integrated yet.)")
  }

  return (
    <div className="container mx-auto px-4 pt-[80px] pb-10">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 text-black text-center">
        Sell Your Car
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 md:p-10 max-w-3xl mx-auto space-y-6"
      >
        {/* Make & Model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="make"
            placeholder="Make (e.g., Toyota)"
            value={formData.make}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
          <input
            type="text"
            name="model"
            placeholder="Model (e.g., Corolla)"
            value={formData.model}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
        </div>

        {/* Year & Condition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="number"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          />
          <select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
            <option value="Salvage">Salvage</option>
          </select>
        </div>

        {/* Price */}
        <input
          type="number"
          name="price"
          placeholder="Price (₦)"
          value={formData.price}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full"
          required
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full h-32 resize-none"
          required
        />

        {/* Image Upload */}
        <div>
          <label className="block mb-2 font-medium text-black">
            Upload Images
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="w-full"
          />

          {formData.images.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mt-4">
              {Array.from(formData.images).map((file, idx) => (
                <div key={idx} className="relative">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${idx}`}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-yellow-500 text-black font-semibold rounded-lg px-6 py-3 hover:bg-yellow-600 hover:shadow-xl hover:-translate-y-1 transform transition"
        >
          Submit Car
        </button>
      </form>
    </div>
  )
}

export default SellCar
