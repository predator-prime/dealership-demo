"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

interface Car {
  id: string;
  name: string;
  price: number;
  year: number;
  mileage: number;
  condition: string;
  transmission: string;
  fuel: string;
  location: string;
  description: string;
  images: string[];
  sellerName: string;
  sellerPhone: string;
  sellerEmail: string;

  // ✅ Added fields
  vin: string;
  bodyType: string;
  drivetrain: string;
  color: string;
  engine: string;
  registered: boolean;
  doors: number;
  seats: number;
  features: string[];
}

export default function CarDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dummyCar: Car = {
      id: "abc123",
      name: slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" "),
      price: 25000000,
      year: 2022,
      mileage: 12000,
      condition: "Used",
      transmission: "Automatic",
      fuel: "Petrol",
      location: "Lagos, Nigeria",
      description:
        "This sleek SUV offers both power and comfort. With a spotless interior, accident-free history, and smooth handling, it's the perfect blend of performance and luxury. Fully registered and ready to drive.",
      images: [
        "/cars/bmw-x5.jpg",
        "/cars/bmw-x5-2.jpg",
        "/cars/bmw-x5-3.jpg",
        "/cars/bmw-x5-4.jpg",
      ],
      sellerName: "AutoWorld Ltd",
      sellerPhone: "+234 801 234 5678",
      sellerEmail: "sales@autoworld.ng",

      // ✅ New fields
      vin: "WBA7U2C54JB123456",
      bodyType: "SUV",
      drivetrain: "AWD",
      color: "Black",
      engine: "3.0L Turbocharged V6",
      registered: true,
      doors: 4,
      seats: 5,
      features: [
        "Leather Seats",
        "Panoramic Roof",
        "Reverse Camera",
        "Adaptive Cruise Control",
        "Keyless Entry",
        "Apple CarPlay / Android Auto",
      ],
    };

    setCar(dummyCar);
    setSelectedImage(dummyCar.images[0] || "/cars/placeholder.jpg");
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <div className="animate-spin h-8 w-8 border-4 border-yellow-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!car) {
    notFound();
  }

  const images = car!.images.length > 0 ? car!.images : ["/cars/placeholder.jpg"];

  return (
    <section className="container mx-auto pt-28 pb-16 px-4 max-w-6xl">
      {/* ✅ Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Left: Image Gallery */}
        <div>
          <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-lg bg-gray-100">
            <Image
              src={selectedImage || images[0]}
              alt={car!.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              placeholder="blur"
              blurDataURL="/cars/placeholder.jpg"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="mt-4 flex gap-3 overflow-x-auto">
            {images.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(img)}
                className={`relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer border-2 transition ${
                  selectedImage === img ? "border-yellow-500" : "border-transparent"
                }`}
              >
                <Image
                  src={img}
                  alt={`${car!.name}-${i}`}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL="/cars/placeholder.jpg"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Core Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-3">{car!.name}</h1>
            <p className="text-yellow-500 text-3xl font-semibold mb-6">
              ₦{car!.price.toLocaleString()}
            </p>

            <div className="grid grid-cols-2 gap-y-3 text-gray-700 text-base">
              <p><span className="font-semibold">Year:</span> {car!.year}</p>
              <p><span className="font-semibold">Mileage:</span> {car!.mileage.toLocaleString()} km</p>
              <p><span className="font-semibold">Condition:</span> {car!.condition}</p>
              <p><span className="font-semibold">Transmission:</span> {car!.transmission}</p>
              <p><span className="font-semibold">Fuel:</span> {car!.fuel}</p>
              <p><span className="font-semibold">Location:</span> {car!.location}</p>
              <p><span className="font-semibold">VIN:</span> {car!.vin}</p>
              <p><span className="font-semibold">Body Type:</span> {car!.bodyType}</p>
              <p><span className="font-semibold">Drivetrain:</span> {car!.drivetrain}</p>
              <p><span className="font-semibold">Color:</span> {car!.color}</p>
              <p><span className="font-semibold">Engine:</span> {car!.engine}</p>
              <p><span className="font-semibold">Registered:</span> {car!.registered ? "Yes" : "No"}</p>
              <p><span className="font-semibold">Doors:</span> {car!.doors}</p>
              <p><span className="font-semibold">Seats:</span> {car!.seats}</p>
            </div>
          </div>

          <button className="mt-8 bg-yellow-500 text-black py-3 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition">
            Contact Dealer
          </button>
        </div>
      </div>

      {/* ✅ Description Card */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-3">Description</h2>
        <p className="text-gray-700 leading-relaxed text-base">{car!.description}</p>
      </div>

      {/* ✅ Features List */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Features & Extras</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-gray-700">
          {car!.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-yellow-500">✔</span> {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* ✅ Seller Card */}
      <div className="bg-gray-50 shadow-sm rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-4">Seller Information</h2>
        <div className="space-y-1 text-gray-800">
          <p className="font-medium">{car!.sellerName}</p>
          <p>📞 {car!.sellerPhone}</p>
          <p>✉️ {car!.sellerEmail}</p>
        </div>
      </div>
    </section>
  );
}
