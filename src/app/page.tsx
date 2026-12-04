import Link from "next/link"
import { BookOpen, ArrowRight } from "lucide-react"
import { Hero } from "@/components/sections/Hero"
import { TrustBadges } from "@/components/sections/TrustBadges"
import { Services } from "@/components/sections/Services"
import { PriceCalculator } from "@/components/sections/PriceCalculator"
import { WhyUs } from "@/components/sections/WhyUs"
import { Gallery } from "@/components/sections/Gallery"
import { Testimonials } from "@/components/sections/Testimonials"
import { ServiceAreas } from "@/components/sections/ServiceAreas"
import { FAQ } from "@/components/sections/FAQ"
import { Contact } from "@/components/sections/Contact"
import { blogPosts } from "@/data/blogPosts"

export default function Home() {
  const publishedPosts = blogPosts.filter((p) => !p.draft).slice(0, 6);

  return (
    <div className="flex flex-col w-full">
      <Hero />
      <TrustBadges />
      <Services />
      <PriceCalculator />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <ServiceAreas />

      {/* Faydalı Parke Rehberleri (Blog İç Link Ağı) */}
      <section className="py-16 lg:py-20 bg-background border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Usta Bilgi Bankası</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Faydalı <span className="text-primary">Parke Rehberleri</span>
              </h2>
              <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                Parke seçimi, genleşme payı, yerden ısıtma uyumu, sistre cila ve 2026 işçilik maliyetleri hakkında sahadan teknik rehberler.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 shrink-0"
            >
              <span>Tüm Rehberleri İncele</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {publishedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group p-6 rounded-2xl bg-card border border-border/80 hover:border-primary/50 transition-all flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary/10">{post.category}</span>
                    <span className="text-foreground/50">•</span>
                    <span className="text-foreground/60">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <span>Rehberi Oku</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <Contact />
    </div>
  )
}
