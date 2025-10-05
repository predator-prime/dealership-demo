"use client"

import Image from "next/image"
import { FaCarSide, FaCar, FaTruckPickup, FaShuttleVan, FaBus } from "react-icons/fa"
import { motion } from "framer-motion"

interface CarTip {
  id: number
  type: string
  heading: string
  description: string
  image: string
  icon: React.ReactElement

}

const tips: CarTip[] = [
  {
    id: 1,
    type: "SUV",
    heading: "Choose an SUV",
    description:
      "Choose an SUV if you value a blend of comfort, versatility, and style. SUVs offer higher seating positions, ample cargo space, and advanced safety features. Perfect for families or outdoor adventures.",
    image: "/suv.jpg",
    icon: <FaCarSide className="text-yellow-500 w-6 h-6" />,
  },
  {
    id: 2,
    type: "Sedan",
    heading: "Choose a Sedan",
    description:
      "Sedans are ideal for city driving, better fuel efficiency, and comfortable commuting. Offers a balance between elegance, performance, and practicality.",
    image: "/sedan.jpg",
    icon: <FaCar className="text-yellow-500 w-6 h-6" />,
  },
  {
    id: 3,
    type: "Pickup",
    heading: "Choose a Pickup",
    description:
      "Pickups excel at carrying heavy loads, towing trailers, and handling rough terrain. Perfect for work or outdoor sports with a rugged style.",
    image: "/pickup.jpg",
    icon: <FaTruckPickup className="text-yellow-500 w-6 h-6" />,
  },
  {
    id: 4,
    type: "Van",
    heading: "Choose a Van",
    description:
      "Vans are ideal for large families or group travels, offering spacious interiors and flexible seating for comfortable long trips.",
    image: "/van.jpg",
    icon: <FaShuttleVan className="text-yellow-500 w-6 h-6" />,
  },
  {
    id: 5,
    type: "Bus",
    heading: "Choose a Bus",
    description:
      "Buses are for transporting larger groups—perfect for shuttle services, schools, or tours, ensuring passenger safety and comfort.",
    image: "/bus.jpg",
    icon: <FaBus className="text-yellow-500 w-6 h-6" />,
  },
]

const HowToChoose: React.FC = () => {
  return (
    <section className="container mx-auto py-16 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        How to Choose the Car for You
      </h2>

      <div className="flex flex-col gap-12">
        {tips.map((tip, index) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`flex flex-col md:flex-row items-center gap-8 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            } hover:scale-[1.02] hover:shadow-xl transition-transform`}
          >
            <div className="md:w-1/2 w-full relative group cursor-pointer">
              <Image
                src={tip.image}
                alt={tip.type}
                width={600}
                height={800}
                className="w-full h-auto rounded-lg object-cover shadow-lg"
              />
              {/* Icon Overlay */}
              <div className="absolute top-4 left-4 bg-black/50 p-2 rounded-full">
                {tip.icon}
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition rounded-lg"></div>
            </div>
            <div className="md:w-1/2 w-full">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">{tip.heading}</h3>
              <p className="text-gray-700 text-lg">{tip.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default HowToChoose
