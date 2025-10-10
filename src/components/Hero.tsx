import Link from "next/link"
import Image from "next/image"

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[65vh] md:h-[90vh]">
      {/* Background video (desktop only) */}
      <video
        className="absolute w-full h-full object-cover hidden md:block"
        src="/hero-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        poster="/hero-fallback.jpg"
      />

      {/* Background fallback image (mobile only) */}
      <div className="absolute w-full h-full object-cover md:hidden">
        <Image
          src="/hero-fallback.jpg"
          alt="Luxury cars"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Overlay */}
      <div className="absolute w-full h-full bg-black/40 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Luxury Cars, Ready to Drive
        </h1>
        <p className="text-white text-lg md:text-2xl mb-6">
          Explore our exclusive collection of new & pre-owned vehicles
        </p>
        <div className="flex space-x-4">
          <Link
            href="/inventory"
            className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
          >
            Buy a Car
          </Link>
          <Link
            href="/test-drive"
            className="bg-transparent border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition"
          >
            Hire a Car
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
