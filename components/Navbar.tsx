"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Announcement bar */}
      <div className="w-full flex justify-center pt-3 px-4">
        <div className="bg-[#1A1A1A] text-white text-sm px-5 py-2 rounded-full flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
          Available for New Projects
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-0.5 cursor-pointer">
            <span className="font-heading text-2xl font-bold text-[#1A1A1A] tracking-tight">
              pixel
            </span>
            <span className="w-4 h-4 rounded-full bg-[#C9502A] inline-block mx-0.5 mb-0.5" />
            <span className="font-heading text-2xl font-bold text-[#1A1A1A] tracking-tight">
              t
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-[#1A1A1A] hover:text-[#C9502A] transition-colors duration-200 cursor-pointer">
              Home
            </Link>
            <Link href="/#work" className="text-sm text-[#1A1A1A] hover:text-[#C9502A] transition-colors duration-200 cursor-pointer">
              Our Works
            </Link>
            <Link href="/#services" className="text-sm text-[#1A1A1A] hover:text-[#C9502A] transition-colors duration-200 cursor-pointer">
              Services
            </Link>
            <Link
              href="/#contact"
              className="bg-[#1A1A1A] text-white text-sm px-5 py-2.5 rounded-full hover:bg-[#C9502A] transition-colors duration-200 cursor-pointer"
            >
              Lets Talk!
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden cursor-pointer p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-0.5 bg-[#1A1A1A] mb-1" />
            <div className="w-5 h-0.5 bg-[#1A1A1A] mb-1" />
            <div className="w-5 h-0.5 bg-[#1A1A1A]" />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            <Link href="/" className="text-sm text-[#1A1A1A]" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/#work" className="text-sm text-[#1A1A1A]" onClick={() => setMenuOpen(false)}>Our Works</Link>
            <Link href="/#services" className="text-sm text-[#1A1A1A]" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link href="/#contact" className="bg-[#1A1A1A] text-white text-sm px-5 py-2.5 rounded-full text-center" onClick={() => setMenuOpen(false)}>
              Lets Talk!
            </Link>
          </div>
        )}
      </nav>
    </>
  )
}
