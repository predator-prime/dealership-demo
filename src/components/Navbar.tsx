"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false) // mobile menu
  const [scrolled, setScrolled] = useState(false)
  const [clientPath, setClientPath] = useState<string | null>(null)

  const pathname = usePathname()

  // ✅ Ensure pathname is only used after hydration
  useEffect(() => {
    setClientPath(pathname)
  }, [pathname])

  const isHome = clientPath === "/"

  // Sticky backdrop blur on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const textColor = isHome && !scrolled ? "text-white" : "text-black"
  const bgClass =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-white/70 backdrop-blur-sm shadow-md"

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${bgClass}`}>
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <Link
          href="/"
          className="hover:scale-110 transform transition duration-300 flex items-center"
        >
          <span className="text-yellow-500 text-3xl md:text-4xl font-bold">Yin</span>
          <span className={`${textColor} text-3xl md:text-4xl font-bold ml-1`}>
            Autos
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/inventory"
            className={`hover:text-yellow-500 transition font-medium ${textColor}`}
          >
            Buy
          </Link>

          {["about", "services", "contact"].map((link) => (
            <Link
              key={link}
              href={`/${link}`}
              className={`hover:text-yellow-500 transition font-medium ${textColor}`}
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          ))}

          <div className="flex space-x-2">
            <Link
              href="/sell-car"
              className="px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-600 hover:shadow-xl hover:-translate-y-1 transform transition"
            >
              Sell a Car
            </Link>
            <Link
              href="/hire-car"
              className="px-4 py-2 border border-yellow-500 text-yellow-500 rounded-lg font-semibold hover:bg-yellow-50 transform transition"
            >
              Hire a Car
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden text-2xl transition duration-300 ${textColor}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Slide-in Menu */}
      {isOpen && (
        <div className="md:hidden fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 p-6 flex flex-col space-y-4 animate-slide-in">
          <Link
            href="/inventory"
            className="hover:text-yellow-500 font-medium text-black"
          >
            Buy
          </Link>

          {["about", "services", "contact"].map((link) => (
            <Link
              key={link}
              href={`/${link}`}
              className="hover:text-yellow-500 font-medium text-black"
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          ))}

          <div className="flex flex-col space-y-2 mt-4">
            <Link
              href="/sell-car"
              className="px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-600 hover:shadow-xl hover:-translate-y-1 transform transition"
            >
              Sell a Car
            </Link>
            <Link
              href="/hire-car"
              className="px-4 py-2 border border-yellow-500 text-yellow-500 rounded-lg font-semibold hover:bg-yellow-50 transform transition"
            >
              Hire a Car
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
