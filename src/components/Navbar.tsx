"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [clientPath, setClientPath] = useState<string | null>(null) // ✅ Typed correctly
  const pathname = usePathname()

  useEffect(() => {
    setClientPath(pathname)
  }, [pathname])

  const isHome = clientPath === "/"

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) return
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isOpen])

  const rightTextColor =
    isHome && !scrolled && !isOpen ? "text-white" : "text-black"

  const navBgClass = isOpen
    ? "bg-white shadow-md transition-none"
    : isHome && !scrolled
    ? "bg-transparent transition-all duration-300"
    : "bg-white/70 backdrop-blur-sm shadow-md transition-all duration-300"

  const sidebarBgClass = "bg-white shadow-xl"
  const secondaryLinks = ["about", "services", "contact"]

  const buttonHoverClass =
    "hover:bg-yellow-600 hover:shadow-xl hover:-translate-y-1 transform transition"

  return (
    <nav className={`fixed w-full z-50 ${navBgClass}`}>
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <Link
          href="/"
          className="hover:scale-110 transform transition duration-300 flex items-center"
        >
          <span className="text-yellow-500 text-3xl md:text-4xl font-bold">Yin</span>
          <span
            className={`${rightTextColor} text-3xl md:text-4xl font-bold ml-1`}
          >
            Autos
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href="/inventory"
            className={`px-4 py-2 bg-yellow-500 rounded-lg font-semibold ${rightTextColor} ${buttonHoverClass}`}
          >
            Buy
          </Link>

          <Link
            href="/sell"
            className={`px-4 py-2 bg-yellow-500 rounded-lg font-semibold ${rightTextColor} ${buttonHoverClass}`}
          >
            Sell a Car
          </Link>

          <Link
            href="/hire"
            className={`px-4 py-2 border border-yellow-500 rounded-lg font-semibold ${rightTextColor} ${buttonHoverClass}`}
          >
            Hire a Car
          </Link>

          {secondaryLinks.map((link) => (
            <Link
              key={link}
              href={`/${link}`}
              className={`hover:text-yellow-500 transition font-medium ${rightTextColor}`}
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className={`md:hidden text-2xl transition duration-300 ${rightTextColor}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile sidebar */}
      {isOpen && (
        <div
          className={`md:hidden fixed top-[60px] left-0 w-64 h-auto ${sidebarBgClass}
          z-50 p-6 flex flex-col space-y-4 rounded-br-2xl shadow-lg animate-slideIn`}
        >
          <Link
            href="/inventory"
            className={`px-4 py-2 bg-yellow-500 rounded-lg font-semibold text-black ${buttonHoverClass} border border-gray-200`}
            onClick={() => setIsOpen(false)}
          >
            Buy
          </Link>

          <Link
            href="/sell"
            className={`px-4 py-2 bg-yellow-500 rounded-lg font-semibold text-black ${buttonHoverClass} border border-gray-200`}
            onClick={() => setIsOpen(false)}
          >
            Sell a Car
          </Link>

          <Link
            href="/hire"
            className={`px-4 py-2 border border-yellow-500 rounded-lg font-semibold text-black ${buttonHoverClass} border-gray-200`}
            onClick={() => setIsOpen(false)}
          >
            Hire a Car
          </Link>

          {secondaryLinks.map((link) => (
            <Link
              key={link}
              href={`/${link}`}
              className="hover:text-yellow-500 font-medium text-black border border-gray-200 rounded-md px-3 py-2"
              onClick={() => setIsOpen(false)}
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          0% {
            opacity: 0;
            transform: translateX(-20px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </nav>
  )
}

export default Navbar
