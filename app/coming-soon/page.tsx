import Link from "next/link"

export default function ComingSoon() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 rounded-full bg-[#C9502A] mx-auto mb-8 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.5} className="w-8 h-8">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>
        <h1 className="font-heading text-5xl font-bold text-[#1A1A1A] mb-4">Coming Soon</h1>
        <p className="text-gray-500 text-base leading-relaxed mb-8">
          We are working on something exciting. Stay tuned!
        </p>
        <Link
          href="/"
          className="inline-block bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#C9502A] transition-colors duration-200 cursor-pointer"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
