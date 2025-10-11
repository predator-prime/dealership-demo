"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { cars } from "@/lib/cars";
import CarCard from "@/components/CarCard";

// ✅ Define proper Car type
type Car = {
  id: number;
  name: string;
  price: string;
  image: string;
  year: number;
  mileage: number;
  type?: string;
};

// Helper: clean price string to number
const parsePrice = (priceStr: string) =>
  Number(priceStr.replace(/[^\d]/g, "")) || 0;

export default function InventoryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialType = searchParams.get("type") || "all";
  const initialBrand = searchParams.get("brand") || "";
  const initialQuery = searchParams.get("q") || "";

  const [searchText, setSearchText] = useState(initialQuery);
  const [brand, setBrand] = useState(initialBrand);
  const [type, setType] = useState(initialType);

  // Price state
  const prices = cars.map((c) => parsePrice(c.price));
  const minPriceAvailable = Math.min(...prices);
  const maxPriceAvailable = Math.max(...prices);

  const [minPrice, setMinPrice] = useState(minPriceAvailable);
  const [maxPrice, setMaxPrice] = useState(maxPriceAvailable);

  const [filteredCars, setFilteredCars] = useState<Car[]>(cars);

  useEffect(() => {
    let updated: Car[] = cars;

    if (type && type !== "all") {
      updated = updated.filter(
        (car) => car.type && car.type.toLowerCase() === type.toLowerCase()
      );
    }

    if (brand) {
      updated = updated.filter((car) =>
        car.name.toLowerCase().includes(brand.toLowerCase())
      );
    }

    if (searchText) {
      updated = updated.filter(
        (car) =>
          car.name.toLowerCase().includes(searchText.toLowerCase()) ||
          car.year.toString().includes(searchText)
      );
    }

    updated = updated.filter((car) => {
      const price = parsePrice(car.price);
      return price >= minPrice && price <= maxPrice;
    });

    setFilteredCars(updated);
  }, [searchText, brand, type, minPrice, maxPrice]);

  const handleSearch = () => {
    const queryParams = new URLSearchParams();
    if (searchText) queryParams.append("q", searchText);
    if (brand) queryParams.append("brand", brand);
    if (type) queryParams.append("type", type);
    router.push(`/inventory?${queryParams.toString()}`);
  };

  return (
    <section className="container mx-auto py-12 px-4 pt-28">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-8 justify-center items-center">
        <input
          type="text"
          placeholder="Search by make, model, or year"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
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
          <option value="tesla">Tesla</option>
          <option value="bmw">BMW</option>
          <option value="audi">Audi</option>
          <option value="mercedes">Mercedes</option>
          <option value="toyota">Toyota</option>
          <option value="range rover">Range Rover</option>
          <option value="honda">Honda</option>
          <option value="ford">Ford</option>
          <option value="chevrolet">Chevrolet</option>
          <option value="jeep">Jeep</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full md:w-1/6 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
        >
          <option value="all">All Types</option>
          <option value="new">New</option>
          <option value="used">Used</option>
        </select>

        <button
          onClick={handleSearch}
          className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition"
        >
          Search
        </button>
      </div>

      {/* Price Range */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-center">
        <div className="w-full md:w-1/3">
          <label className="block text-gray-700 font-medium mb-1">
            Min Price: ₦{minPrice.toLocaleString()}
          </label>
          <input
            type="range"
            min={minPriceAvailable}
            max={maxPriceAvailable}
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-full accent-yellow-500"
          />
        </div>
        <div className="w-full md:w-1/3">
          <label className="block text-gray-700 font-medium mb-1">
            Max Price: ₦{maxPrice.toLocaleString()}
          </label>
          <input
            type="range"
            min={minPriceAvailable}
            max={maxPriceAvailable}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-yellow-500"
          />
        </div>
      </div>

      {/* Cars Grid */}
      {filteredCars.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCars.map((car) => (
            <CarCard
              key={car.id}
              id={car.id} // ✅ FIXED: Pass id prop to match CarCardProps
              name={car.name}
              price={car.price}
              image={car.image}
              year={car.year}
              mileage={car.mileage}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-700 mt-8">
          No cars found matching your filters.
        </p>
      )}
    </section>
  );
}
