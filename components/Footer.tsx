import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-0.5 mb-3">
              <span className="font-heading text-2xl font-bold text-white tracking-tight">pixel</span>
              <span className="w-4 h-4 rounded-full bg-[#C9502A] inline-block mx-0.5 mb-0.5" />
              <span className="font-heading text-2xl font-bold text-white tracking-tight">t</span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              From simple ideas to refined forms — we mold every pixel with purpose.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Navigation</p>
            <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer">Home</Link>
            <Link href="/#work" className="text-sm text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer">Our Works</Link>
            <Link href="/#services" className="text-sm text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer">Services</Link>
            <Link href="/#contact" className="text-sm text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer">Contact</Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Get in Touch</p>
            <p className="text-sm text-gray-300">+91 76740 09502</p>
            <p className="text-sm text-gray-300">+91 98334 49502</p>
            <a
              href="https://wa.me/917674009502"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#C9502A] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} PixelPot. All rights reserved.</p>
          <p className="text-xs text-gray-500">Crafted with care in India</p>
        </div>
      </div>
    </footer>
  )
}
