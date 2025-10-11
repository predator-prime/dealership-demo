import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-64 md:h-80 lg:h-96 flex items-center justify-center bg-[url('/showroom.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative text-4xl md:text-5xl font-bold text-white z-10">
          About Us
        </h1>
      </section>

      {/* Who We Are */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
          Our dealership platform connects buyers with premium cars from trusted dealers across the country.
          Whether you’re searching for a brand-new luxury ride or a reliable pre-owned vehicle,
          we make the process simple, transparent, and enjoyable.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To simplify car buying and selling by providing a modern, trustworthy,
              and seamless experience for both customers and dealerships.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become the leading online hub for premium cars,
              setting new standards for convenience, transparency, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-yellow-500">500+</p>
            <p className="text-gray-700">Cars Listed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-yellow-500">200+</p>
            <p className="text-gray-700">Trusted Dealers</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-yellow-500">99%</p>
            <p className="text-gray-700">Customer Satisfaction</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-yellow-500">24/7</p>
            <p className="text-gray-700">Support</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Ready to Find Your Next Car?
        </h2>
        <Link
          href="/inventory"
          className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
        >
          Browse Cars
        </Link>
      </section>
    </main>
  );
}
