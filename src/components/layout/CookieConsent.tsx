"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Cookie, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    try {
      const consent = localStorage.getItem('parke_cookie_consent')
      const dismissed = sessionStorage.getItem('parke_cookie_dismissed')
      if (!consent && !dismissed) {
        const timer = setTimeout(() => setIsVisible(true), 1200)
        return () => clearTimeout(timer)
      }
    } catch {
      // Depolama erişimi kısıtlıysa sessizce geç
    }
  }, [])

  const acceptCookies = () => {
    try {
      localStorage.setItem('parke_cookie_consent', 'accepted')
    } catch {
      // ignore
    }
    setIsVisible(false)
  }

  const dismissBanner = () => {
    try {
      sessionStorage.setItem('parke_cookie_dismissed', '1')
    } catch {
      // ignore
    }
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div
      role="region"
      aria-label="Çerez bildirimi"
      className="fixed bottom-[76px] md:bottom-4 left-3 right-3 md:left-auto md:right-4 md:max-w-sm z-40 animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <div className="px-3.5 py-2.5 rounded-xl bg-card/95 backdrop-blur-md text-card-foreground border border-border/90 shadow-lg flex items-center gap-2.5">
        <Cookie className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <p className="text-[11px] sm:text-xs text-foreground/80 leading-snug flex-1 min-w-0">
          Deneyiminiz için çerez kullanıyoruz.{' '}
          <Link href="/gizlilik-politikasi" className="text-primary underline underline-offset-2 hover:text-primary/80 whitespace-nowrap">
            Detaylar
          </Link>
        </p>
        <div className="flex items-center gap-1 shrink-0">
          <Button
            size="sm"
            onClick={acceptCookies}
            className="h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Kabul Et
          </Button>
          <button
            type="button"
            onClick={dismissBanner}
            className="text-foreground/50 hover:text-foreground hover:bg-secondary/80 p-1.5 rounded-lg transition-colors cursor-pointer"
            aria-label="Çerez bildirimini kapat"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
