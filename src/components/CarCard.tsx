import Image from "next/image";
import Link from "next/link";

interface CarCardProps {
  name: string;
  price: string;
  image: string;
  year: number;
  mileage: number;
}

const CarCard: React.FC<CarCardProps> = ({ name, price, image, year, mileage }) => {
  // Create a clean URL slug for inventory details link
  const slug = name.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
      {/* ✅ Optimized image */}
      <div className="relative w-full h-48">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          priority={false}
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-gray-600">
          {year} • {mileage.toLocaleString()} km
        </p>
        <p className="text-yellow-500 font-bold text-lg mt-2">{price}</p>
        <Link
          href={`/inventory/${slug}`}
          className="mt-3 inline-block w-full text-center px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-600 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
