import Link from "next/link"
import { cases } from "@/lib/cases"

const clients = [
  "Speak 2 University", "Times Network", "Euforbia", "TerraviewOS",
  "Jebel K9", "Prime Sourcing", "LSInextGen", "Little Skool House",
  "DollarBull", "ChatFlair",
]

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "UX/UI Design",
    desc: "We design intuitive, user-centered experiences focused on clarity, usability, and conversion.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35M11 8v3l2 2" />
      </svg>
    ),
    title: "UX Research & Audit",
    desc: "Deep user insights, usability testing, and audits to identify experience gaps and opportunities.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    title: "Product Strategy",
    desc: "We define product direction, user journeys, and feature priorities based on real user needs.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Web/App Development",
    desc: "We build blazing fast, stunning, and secure web and mobile applications.",
  },
]

const testimonials = [
  {
    title: "Best in business",
    body: "Pixelpot's UX expertise made a significant impact on the success of our project. Their team's ability to create an intuitive and delightful user experience set them apart.",
    role: "Head of Product",
    company: "Dollarbull",
  },
  {
    title: "Simply outstanding",
    body: "Working with PixelPot was an absolute pleasure! Their team's dedication to understanding our users' needs and crafting seamless experiences truly stood out.",
    role: "Tech Lead",
    company: "LSI NextGen",
  },
  {
    title: "Leading the industry",
    body: "Pixelpot transformed our complex ideas into intuitive interfaces that our customers love. PixelPot's expertise and professionalism made them an invaluable partner.",
    role: "CEO",
    company: "NotionInn",
  },
  {
    title: "Perfection everywhere",
    body: "We're incredibly satisfied with the collaboration and look forward to working with Pixelpot on future projects.",
    role: "Co-Founder",
    company: "Terraview",
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-[#1A1A1A] mb-4">
            Shaping the Future of
            <br />
            <span className="text-[#C9502A]">digital experiences.</span>
          </h1>
          <p className="text-gray-500 text-lg mt-6 mb-10 leading-relaxed">
            From simple ideas to refined forms — we mold every pixel with purpose.
          </p>
          <Link
            href="/#contact"
            className="inline-block bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#C9502A] transition-colors duration-200 cursor-pointer"
          >
            Get in Touch
          </Link>
        </div>
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-[#C9502A] to-[#8B3520] flex-shrink-0 shadow-2xl" />
      </section>

      {/* Trusted by clients */}
      <section className="bg-[#F5F0EB] py-12 overflow-hidden">
        <p className="text-center text-xs font-semibold text-[#1A1A1A] tracking-widest uppercase mb-8">
          Trusted By Clients Worldwide
        </p>
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee gap-12 whitespace-nowrap">
            {[...clients, ...clients].map((c, i) => (
              <span key={i} className="text-[#1A1A1A]/40 font-heading text-xl font-semibold flex-shrink-0 px-4">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Our Finest Work */}
      <section id="work" className="bg-[#F5EDE8] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-3">
            Our <span className="text-[#C9502A]">Finest Work</span>
          </h2>
          <p className="text-gray-500 mb-12 text-base">
            Championing user experience design across industries, geographies, &amp; demographics
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cases.map((c) => (
              <div key={c.slug} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer">
                <div className="h-48 w-full" style={{ backgroundColor: c.coverColor }} />
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-[#1A1A1A] mb-2">{c.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{c.description}</p>
                  <Link
                    href={`/${c.slug}`}
                    className="text-sm font-medium text-[#1A1A1A] border-b border-[#1A1A1A] hover:text-[#C9502A] hover:border-[#C9502A] transition-colors duration-200 pb-0.5"
                  >
                    View Case Study
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-3">
            Our <span className="text-[#C9502A]">Services</span>
          </h2>
          <p className="text-gray-500 mb-12 text-base">Services focused on clarity, performance, and long-term growth.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#C9502A] text-white flex items-center justify-center mb-5">
                  {s.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#1A1A1A] mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F5EDE8] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-3">
            Love from <span className="text-[#C9502A]">Clients</span>
          </h2>
          <p className="text-gray-500 mb-12 text-base">A rewarding outcome of our dedication and hard work!</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((t) => (
              <div key={t.title} className="border-l-2 border-[#C9502A] pl-5 flex flex-col justify-between gap-6">
                <div>
                  <h4 className="font-heading text-base font-bold text-[#1A1A1A] mb-3">{t.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{t.body}</p>
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1A1A1A]">{t.role}</p>
                  <p className="text-[#C9502A] text-sm">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-2 leading-tight">
                Have an Idea?
              </h2>
              <h3 className="font-heading text-4xl md:text-5xl font-bold text-[#C9502A] mb-10 leading-tight">
                Let&apos;s Work Together
              </h3>
              <div className="bg-[#C9502A] rounded-2xl p-8 text-white">
                <p className="text-sm mb-1 text-white/80">Call us directly on:</p>
                <p className="font-semibold text-lg mb-0.5">+91 76740 09502</p>
                <p className="font-semibold text-lg mb-6">/ +91 98334 49502</p>
                <div className="flex items-start gap-4">
                  <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full mt-1">Or</span>
                  <div>
                    <p className="text-sm text-white/80 mb-2">Connect on WhatsApp:</p>
                    <a
                      href="https://wa.me/917674009502"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white font-medium text-sm hover:underline cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="text-sm text-[#1A1A1A] mb-1 block">
                    Your Name <span className="text-[#C9502A]">*</span>
                  </label>
                  <input id="name" type="text" placeholder="Jane Smith"
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C9502A] transition" />
                </div>
                <div>
                  <label htmlFor="company" className="text-sm text-[#1A1A1A] mb-1 block">Company Name</label>
                  <input id="company" type="text" placeholder="Company Name"
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C9502A] transition" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm text-[#1A1A1A] mb-1 block">
                    Email <span className="text-[#C9502A]">*</span>
                  </label>
                  <input id="email" type="email" placeholder="Your Email"
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C9502A] transition" />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm text-[#1A1A1A] mb-1 block">
                    Contact Number <span className="text-[#C9502A]">*</span>
                  </label>
                  <input id="phone" type="tel" placeholder="Your Contact Number"
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C9502A] transition" />
                </div>
              </div>
              <div>
                <label htmlFor="project" className="text-sm text-[#1A1A1A] mb-1 block">About the Project</label>
                <textarea id="project" rows={5} placeholder="Describe the project"
                  className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C9502A] transition resize-none" />
              </div>
              <div className="flex justify-end">
                <button type="submit"
                  className="bg-[#1A1A1A] text-white px-10 py-4 rounded-full text-sm font-medium hover:bg-[#C9502A] transition-colors duration-200 cursor-pointer">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
