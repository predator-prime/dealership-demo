"use client"

import Link from "next/link"

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">
            <span className="text-yellow-500">Yin</span>Autos
          </h1>
          <p className="text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-gray-400 text-sm">&copy; 2025 YinAutos. All rights reserved.</p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h2 className="font-semibold text-xl">Quick Links</h2>
          <ul className="space-y-2 text-gray-300">
            <li><Link href="/inventory" className="hover:text-yellow-500 transition">Inventory</Link></li>
            <li><Link href="/sell-car" className="hover:text-yellow-500 transition">Sell a Car</Link></li>
            <li><Link href="/hire-car" className="hover:text-yellow-500 transition">Hire a Car</Link></li>
            <li><Link href="/about" className="hover:text-yellow-500 transition">About Us</Link></li>
            <li><Link href="/services" className="hover:text-yellow-500 transition">Services</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="space-y-4">
          <h2 className="font-semibold text-xl">Resources</h2>
          <ul className="space-y-2 text-gray-300">
            <li><Link href="#" className="hover:text-yellow-500 transition">Blog</Link></li>
            <li><Link href="#" className="hover:text-yellow-500 transition">FAQs</Link></li>
            <li><Link href="#" className="hover:text-yellow-500 transition">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-yellow-500 transition">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-yellow-500 transition">Careers</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="space-y-4">
          <h2 className="font-semibold text-xl">Contact Us</h2>
          <p className="text-gray-300">1234 Car Street, Port Harcourt, Rivers State</p>
          <p className="text-gray-300">Phone: +234 800 000 0000</p>
          <p className="text-gray-300">Email: info@yinautos.com</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="text-gray-400 hover:text-yellow-500 transition">FB</a>
            <a href="#" className="text-gray-400 hover:text-yellow-500 transition">TW</a>
            <a href="#" className="text-gray-400 hover:text-yellow-500 transition">IG</a>
            <a href="#" className="text-gray-400 hover:text-yellow-500 transition">LI</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-8">
        <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row justify-between text-gray-400 text-sm">
          <p>&copy; 2025 YinAutos. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <Link href="#" className="hover:text-yellow-500 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-yellow-500 transition">Terms of Service</Link>
            <Link href="#" className="hover:text-yellow-500 transition">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
