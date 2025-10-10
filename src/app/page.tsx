"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Hero from "@/components/Hero"
import FeaturedCars from "@/components/FeaturedCars"
import HowToChoose from "@/components/HowToChoose"

export default function Home() {
  const [searchText, setSearchText] = useState("")
  const [brand, setBrand] = useState("")
  const [condition, setCondition] = useState("")
  const [priceRange, setPriceRange] = useState(5000000) // start at 5M ₦
  const [formattedPrice, setFormattedPrice] = useState("₦5,000,000")

  const router = useRouter()

  useEffect(() => {
    setFormattedPrice(`₦${priceRange.toLocaleString()}`)
  }, [priceRange])

  const handleSearch = () => {
    const queryParams = new URLSearchParams()
    if (searchText) queryParams.append("q", searchText)
    if (brand) queryParams.append("brand", brand)
    if (condition) queryParams.append("condition", condition)
    if (priceRange) queryParams.append("maxPrice", priceRange.toString())

    router.push(`/inventory?${queryParams.toString()}`)
  }

  return (
    <>
      <Hero />

      {/* Filter/Search Bar */}
      <section className="container mx-auto py-8 px-4">
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-xl md:text-2xl font-semibold mb-3">
            Search by Filter
          </h3>

          <div className="flex flex-col md:flex-row justify-center items-center gap-3 w-full">
            <input
              type="text"
              placeholder="Search by make, model, or year"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full md:w-1/4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full md:w-1/6 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="">All Brands</option>
              <option value="ferrari">Ferrari</option>
              <option value="lamborghini">Lamborghini</option>
              <option value="porsche">Porsche</option>
              <option value="bentley">Bentley</option>
            </select>

            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full md:w-1/6 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="">All Conditions</option>
              <option value="new">New</option>
              <option value="used">Used</option>
              <option value="imported">Imported</option>
            </select>

            <div className="w-full md:w-1/4 flex flex-col items-center border border-gray-300 rounded-lg p-3">
              <input
                type="range"
                min={0}
                max={50000000}
                step={500000}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-4/5 accent-yellow-500 h-2 rounded-lg bg-gray-200 appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #FFC107 0%, #FFC107 ${
                    (priceRange / 50000000) * 100
                  }%, #e5e7eb ${(priceRange / 50000000) * 100}%, #e5e7eb 100%)`,
                }}
              />
              <span className="mt-2 text-sm text-gray-700">
                Max Price: {formattedPrice}
              </span>
            </div>

            <button
              onClick={handleSearch}
              className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* ✅ Featured Cars moved out to remove extra padding */}
      <FeaturedCars />

      <HowToChoose />
    </>
  )
}
