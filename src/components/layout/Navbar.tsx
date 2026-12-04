"use client"

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site.config'
import { trackPhoneCall } from '@/lib/analytics'
import { isDistrictIndexable } from '@/lib/districtData'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesDropdown, setServicesDropdown] = useState(false)
  const [districtsDropdown, setDistrictsDropdown] = useState(false)
  const scrolledRef = useRef(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24
      if (next !== scrolledRef.current) {
        scrolledRef.current = next
        setIsScrolled(next)
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setServicesDropdown(false)
        setDistrictsDropdown(false)
        setMobileMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdown(false)
        setDistrictsDropdown(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const serviceSublinks = [
    { name: "Tüm Hizmetler", href: "/hizmetler" },
    { name: "Laminat Parke Döşeme", href: "/hizmetler/laminat-parke-doseme" },
    { name: "Süpürgelik Montajı", href: "/hizmetler/supurgelik-montaji" },
    { name: "Parke Tamiri ve Bakımı", href: "/hizmetler/parke-tamiri" },
    { name: "Eski Parke Sökümü", href: "/hizmetler/eski-parke-sokumu" },
    { name: "PVC, LVT & SPC Zemin", href: "/hizmetler/pvc-lvt-spc-zemin" },
    { name: "Yerden Isıtmalı Parke", href: "/hizmetler/yerden-isitmali-zemin-parke" },
    { name: "Ofis & Ticari Zemin", href: "/hizmetler/ofis-ticari-zemin" },
    { name: "Masif Parke & Sistre Cila", href: "/hizmetler/masif-parke-ve-sistre-cila" },
    { name: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
  ]

  const rawDistrictSublinks = [
    { name: "Tüm İstanbul Bölgeleri", href: "/istanbul" },
    { name: "Anadolu Yakası Parke Ustası", href: "/istanbul/anadolu-yakasi" },
    { name: "Pendik Parke Ustası", href: "/istanbul/pendik", slug: "pendik" },
    { name: "Kartal Parke Ustası", href: "/istanbul/kartal", slug: "kartal" },
    { name: "Maltepe Parke Ustası", href: "/istanbul/maltepe", slug: "maltepe" },
    { name: "Tuzla Parke Ustası", href: "/istanbul/tuzla", slug: "tuzla" },
    { name: "Kadıköy Parke Ustası", href: "/istanbul/kadikoy", slug: "kadikoy" },
    { name: "Ataşehir Parke Ustası", href: "/istanbul/atasehir", slug: "atasehir" },
    { name: "Ümraniye Parke Ustası", href: "/istanbul/umraniye", slug: "umraniye" },
    { name: "Beşiktaş Parke Ustası", href: "/istanbul/besiktas", slug: "besiktas" },
    { name: "Bakırköy Parke Ustası", href: "/istanbul/bakirkoy", slug: "bakirkoy" },
    { name: "Başakşehir Parke Ustası", href: "/istanbul/basaksehir", slug: "basaksehir" },
    { name: "Beylikdüzü Parke Ustası", href: "/istanbul/beylikduzu", slug: "beylikduzu" },
    { name: "Gebze Parke Ustası", href: "/kocaeli/gebze", slug: "gebze" },
  ]

  const districtSublinks = rawDistrictSublinks.filter(
    (item) => !item.slug || isDistrictIndexable(item.slug)
  )

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-[60] transition-[background-color,border-color,padding,box-shadow] duration-200 ease-out ${
        isScrolled || mobileMenuOpen
          ? 'bg-white dark:bg-neutral-950 border-b border-border/80 shadow-sm py-3'
          : 'bg-gradient-to-b from-background/90 to-transparent border-b border-transparent py-4 lg:py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => {
              setServicesDropdown(false)
              setDistrictsDropdown(false)
              setMobileMenuOpen(false)
            }}
            className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="text-2xl font-bold tracking-tight text-foreground">
              Parke<span className="text-primary">Ustam</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Ana Menü">
            {/* Hizmetler Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setServicesDropdown(true)
                setDistrictsDropdown(false)
              }}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-primary text-foreground py-2 cursor-pointer"
                onClick={() => {
                  setServicesDropdown((prev) => !prev)
                  setDistrictsDropdown(false)
                }}
                aria-expanded={servicesDropdown}
                aria-haspopup="true"
              >
                <span>Hizmetlerimiz</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform duration-150 ${
                    servicesDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 transition-[opacity,transform,visibility] duration-150 ease-out ${
                  servicesDropdown
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 -translate-y-1 pointer-events-none invisible'
                }`}
                aria-hidden={!servicesDropdown}
              >
                <div className="w-64 p-2 rounded-2xl bg-card border border-border/80 shadow-[0_14px_36px_-14px_rgba(20,20,19,0.16)] space-y-0.5">
                  {serviceSublinks.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      tabIndex={servicesDropdown ? 0 : -1}
                      onClick={() => setServicesDropdown(false)}
                      className="block px-3 py-2 rounded-xl text-[13px] font-medium text-foreground/85 hover:text-primary hover:bg-secondary/80 transition-colors"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Fiyat Rehberi */}
            <Link
              href="/parke-doseme-fiyatlari"
              className="text-sm font-semibold transition-colors hover:text-primary text-foreground py-2"
            >
              Fiyat Rehberi
            </Link>

            {/* İlçeler Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setDistrictsDropdown(true)
                setServicesDropdown(false)
              }}
              onMouseLeave={() => setDistrictsDropdown(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-primary text-foreground py-2 cursor-pointer"
                onClick={() => {
                  setDistrictsDropdown((prev) => !prev)
                  setServicesDropdown(false)
                }}
                aria-expanded={districtsDropdown}
                aria-haspopup="true"
              >
                <span>İlçeler</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform duration-150 ${
                    districtsDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 transition-[opacity,transform,visibility] duration-150 ease-out ${
                  districtsDropdown
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 -translate-y-1 pointer-events-none invisible'
                }`}
                aria-hidden={!districtsDropdown}
              >
                <div className="w-64 p-2 rounded-2xl bg-card border border-border/80 shadow-[0_14px_36px_-14px_rgba(20,20,19,0.16)] space-y-0.5 max-h-[75vh] overflow-y-auto overscroll-contain">
                  {districtSublinks.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      tabIndex={districtsDropdown ? 0 : -1}
                      onClick={() => setDistrictsDropdown(false)}
                      className="block px-3 py-2 rounded-xl text-[13px] font-medium text-foreground/85 hover:text-primary hover:bg-secondary/80 transition-colors"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Blog */}
            <Link
              href="/blog"
              className="text-sm font-semibold transition-colors hover:text-primary text-foreground py-2"
            >
              Blog
            </Link>

            {/* Hakkımızda */}
            <Link
              href="/hakkimizda"
              className="text-sm font-semibold transition-colors hover:text-primary text-foreground py-2"
            >
              Hakkımızda
            </Link>

            {/* İletişim */}
            <Link
              href="/iletisim"
              className="text-sm font-semibold transition-colors hover:text-primary text-foreground py-2"
            >
              İletişim
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="default"
              size="lg"
              className="rounded-full shadow-sm gap-2 font-semibold"
              asChild
              onClick={() => trackPhoneCall('navbar_cta')}
            >
              <a href={`tel:${siteConfig.phoneRaw}`}>
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phoneFormatted}</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-foreground hover:bg-secondary/80 transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menüyü Aç"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-card border-b border-border shadow-xl p-5 pb-10 lg:hidden h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            <div className="space-y-0.5">
              <span className="block text-xs font-bold uppercase tracking-wider text-primary px-3 py-1">
                Hizmetlerimiz
              </span>
              {serviceSublinks.map((sub) => (
                <Link
                  key={sub.name}
                  href={sub.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-3 text-foreground font-medium text-sm hover:bg-secondary/80 hover:text-primary rounded-xl transition-colors"
                >
                  {sub.name}
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-border/70">
              <Link
                href="/parke-doseme-fiyatlari"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 text-foreground font-medium text-sm hover:bg-secondary/80 hover:text-primary rounded-xl transition-colors"
              >
                Fiyat Rehberi (2026 İşçilik)
              </Link>
            </div>

            <div className="space-y-1 pt-2 border-t border-border/70">
              <span className="block text-xs font-bold uppercase tracking-wider text-primary px-3 py-1">
                Popüler İlçeler
              </span>
              <div className="grid grid-cols-2 gap-1">
                {districtSublinks.slice(1, 7).map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[44px] px-3 text-foreground/85 text-xs font-medium hover:bg-secondary/80 hover:text-primary rounded-xl transition-colors"
                  >
                    {sub.name.replace(' Parke Ustası', '')}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-border/70 space-y-0.5">
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 text-foreground font-medium text-sm hover:bg-secondary/80 hover:text-primary rounded-xl transition-colors"
              >
                Blog ve Rehber
              </Link>
              <Link
                href="/hakkimizda"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 text-foreground font-medium text-sm hover:bg-secondary/80 hover:text-primary rounded-xl transition-colors"
              >
                Hakkımızda
              </Link>
              <Link
                href="/iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 text-foreground font-medium text-sm hover:bg-secondary/80 hover:text-primary rounded-xl transition-colors"
              >
                İletişim & Keşif Formu
              </Link>
            </div>

            <Button
              variant="default"
              className="w-full mt-2 gap-2 rounded-full h-12 font-semibold"
              size="lg"
              asChild
              onClick={() => trackPhoneCall('navbar_mobile_cta')}
            >
              <a href={`tel:${siteConfig.phoneRaw}`}>
                <Phone className="w-4 h-4" />
                Hemen Ara: {siteConfig.phoneFormatted}
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
