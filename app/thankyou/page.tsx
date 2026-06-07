import Link from "next/link"

export default function ThankYou() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 rounded-full bg-[#C9502A] mx-auto mb-8 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-8 h-8">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="font-heading text-5xl font-bold text-[#1A1A1A] mb-4">Thank You!</h1>
        <p className="text-gray-500 text-base leading-relaxed mb-8">
          We&apos;ve received your message and will get back to you within 24 hours. Looking forward to working with you!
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
