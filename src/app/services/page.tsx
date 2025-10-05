"use client"

import Image from "next/image"
import { FaCarSide, FaMoneyBillWave, FaTools, FaExchangeAlt, FaShieldAlt, FaGlobe } from "react-icons/fa"

const services = [
  {
    id: 1,
    title: "Car Sales",
    description: "Explore a wide range of new and certified pre-owned luxury cars tailored to fit your lifestyle.",
    icon: <FaCarSide className="text-4xl text-yellow-500 mx-auto mb-4" />,
  },
  {
    id: 2,
    title: "Car Financing",
    description: "Flexible financing options with trusted banking partners to help you drive your dream car.",
    icon: <FaMoneyBillWave className="text-4xl text-yellow-500 mx-auto mb-4" />,
  },
  {
    id: 3,
    title: "Trade-In & Valuation",
    description: "Upgrade easily by trading in your old vehicle at competitive market rates.",
    icon: <FaExchangeAlt className="text-4xl text-yellow-500 mx-auto mb-4" />,
  },
  {
    id: 4,
    title: "After-Sales Service",
    description: "Keep your car in peak condition with our trusted maintenance and repair services.",
    icon: <FaTools className="text-4xl text-yellow-500 mx-auto mb-4" />,
  },
  {
    id: 5,
    title: "Insurance Assistance",
    description: "Get the best insurance packages with our partnered providers for total peace of mind.",
    icon: <FaShieldAlt className="text-4xl text-yellow-500 mx-auto mb-4" />,
  },
  {
    id: 6,
    title: "Car Import Assistance",
    description: "Import rare and exclusive models with our hassle-free international car sourcing service.",
    icon: <FaGlobe className="text-4xl text-yellow-500 mx-auto mb-4" />,
  },
]

export default function ServicesPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/services-banner.jpg" // replace with your dealership banner image
          alt="Luxury cars banner"
          fill
          className="object-cover"
        />
        {/* Less blur, darker overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h1>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-12">
          We provide premium automotive services designed to give you the best buying and ownership experience.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg
                         hover:shadow-2xl transform hover:scale-105
                         transition duration-500 ease-in-out text-center"
            >
              {service.icon}
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
