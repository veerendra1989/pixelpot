import { cases, getCaseBySlug } from "@/lib/cases"
import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"

export async function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = getCaseBySlug(slug)
  if (!c) return {}
  return { title: `${c.title} — PixelPot Case Study`, description: c.tagline }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getCaseBySlug(slug)
  if (!c) notFound()

  const others = cases.filter((x) => x.slug !== c.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="w-full" style={{ backgroundColor: c.coverColor }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
              {c.category}
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
              {c.title}
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">{c.tagline}</p>
            <div className="flex flex-wrap gap-2 mt-8">
              {c.tags.map((tag) => (
                <span key={tag} className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <div className="mb-12">
            <h2 className="font-heading text-2xl font-bold text-[#1A1A1A] mb-4">Overview</h2>
            <p className="text-gray-600 text-base leading-relaxed">{c.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="border-l-2 border-[#C9502A] pl-5">
              <h3 className="font-heading text-sm font-bold text-[#C9502A] uppercase tracking-widest mb-2">Challenge</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.challenge}</p>
            </div>
            <div className="border-l-2 border-[#C9502A] pl-5">
              <h3 className="font-heading text-sm font-bold text-[#C9502A] uppercase tracking-widest mb-2">Solution</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.solution}</p>
            </div>
            <div className="border-l-2 border-[#C9502A] pl-5">
              <h3 className="font-heading text-sm font-bold text-[#C9502A] uppercase tracking-widest mb-2">Outcome</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.outcome}</p>
            </div>
          </div>

          {/* Cover placeholder */}
          <div
            className="w-full h-80 rounded-2xl mb-12 flex items-center justify-center"
            style={{ backgroundColor: c.coverColor + "33" }}
          >
            <span className="text-gray-400 text-sm">Project visuals coming soon</span>
          </div>
        </div>
      </section>

      {/* More work */}
      <section className="bg-[#F5EDE8] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-[#1A1A1A] mb-10">
            More <span className="text-[#C9502A]">Work</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer">
                <div className="h-40 w-full" style={{ backgroundColor: o.coverColor }} />
                <div className="p-5">
                  <h3 className="font-heading text-base font-bold text-[#1A1A1A] mb-1 group-hover:text-[#C9502A] transition-colors duration-200">
                    {o.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{o.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/#work" className="inline-block bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#C9502A] transition-colors duration-200 cursor-pointer">
              View All Work
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
