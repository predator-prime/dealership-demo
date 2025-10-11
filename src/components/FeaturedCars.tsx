"use client"
import { useState, useEffect } from "react"
import CarCard from "./CarCard"
import { cars } from "../lib/cars"

const FeaturedCars: React.FC = () => {
  const [randomCars, setRandomCars] = useState<typeof cars>([])

  useEffect(() => {
    // Shuffle only on client to avoid hydration mismatch
    const shuffled = [...cars].sort(() => Math.random() - 0.5)
    setRandomCars(shuffled.slice(0, 8))
  }, [])

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-2">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
          Featured Cars
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-6">
          {randomCars.map((car) => (
            <CarCard
              key={car.id}
              id={car.id}             
              name={car.name}
              price={car.price}
              image={car.image}
              year={car.year}
              mileage={car.mileage}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCars
