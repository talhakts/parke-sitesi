"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, ArrowRight, MessageSquare, User, MapPinned, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Reveal } from '@/components/ui/Reveal'
import { districts } from '@/lib/districts'
import { siteConfig } from '@/config/site.config'
import { trackFormSubmission, trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics'

interface ContactProps {
  initialDistrict?: string;
  defaultDistrict?: string;
}

const PRIORITY_SLUGS = ["pendik", "kartal", "maltepe", "tuzla", "kadikoy", "atasehir", "umraniye"];

export function Contact({ initialDistrict = "", defaultDistrict = "" }: ContactProps) {
  const resolvedDistrict = defaultDistrict || initialDistrict;

  const sortedDistricts = [
    ...PRIORITY_SLUGS
      .map((slug) => districts.find((d) => d.slug === slug))
      .filter((d): d is (typeof districts)[number] => Boolean(d)),
    ...districts.filter((d) => !PRIORITY_SLUGS.includes(d.slug)),
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    district: resolvedDistrict,
    message: '',
    kvkkConsent: false,
    honeypot: '' // Spam koruma honeypot alanı
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const buildWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Merhaba Parke Ustam, web sitenizden ücretsiz keşif ve fiyat teklifi almak istiyorum.\n\n` +
      `• İsim: ${formData.name.trim() || 'Belirtilmedi'}\n` +
      `• Telefon: ${formData.phone.trim() || 'Belirtilmedi'}\n` +
      `• İlçe: ${formData.district.trim() || resolvedDistrict || 'Belirtilmedi'}\n` +
      `• Alan / Talep: ${formData.message.trim() || 'Belirtilmedi'}`
    );
    return `https://wa.me/${siteConfig.whatsappRaw}?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Spam honeypot kontrolü
    if (formData.honeypot) {
      return;
    }

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage("Lütfen adınızı ve telefon numaranızı giriniz.");
      return;
    }

    if (!formData.kvkkConsent) {
      setErrorMessage("Lütfen KVKK Aydınlatma Metni'ni onaylayınız.");
      return;
    }

    const whatsappUrl = buildWhatsAppUrl();
    trackFormSubmission(formData.district.trim() || resolvedDistrict);
    trackWhatsAppClick('contact_form_submit');
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="iletisim" className="py-20 lg:py-24 bg-muted/30 border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Sol Taraf: İletişim Bilgileri */}
          <Reveal className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>Ücretsiz Keşif &amp; İletişim</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Bizimle <span className="text-primary">İletişime Geçin</span>
              </h2>
              <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
                Ücretsiz keşif talebi, anında işçilik teklifi veya zemin hakkında merak ettiğiniz sorular için formu doldurabilir ya da doğrudan arayabilirsiniz.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center gap-4 p-4 sm:p-5 bg-card rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground/55 uppercase tracking-wider">
                    Telefon / WhatsApp
                  </p>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    onClick={() => trackPhoneCall('contact_section')}
                    className="min-h-[44px] inline-flex items-center text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 sm:p-5 bg-card rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground/55 uppercase tracking-wider">
                    E-posta
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="min-h-[44px] inline-flex items-center text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors break-all sm:break-normal"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 sm:p-5 bg-card rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground/55 uppercase tracking-wider">
                    Hizmet Alanımız
                  </p>
                  <p className="text-base sm:text-lg font-bold text-foreground leading-snug pt-0.5">
                    {siteConfig.serviceAreas.primary}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border/80 border-l-4 border-l-primary shadow-xs space-y-1.5">
              <p className="font-semibold text-foreground text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Çalışma Saatleri &amp; Dönüş Süresi</span>
              </p>
              <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">
                {siteConfig.workingHours}. {siteConfig.responseTime}.
              </p>
            </div>
          </Reveal>

          {/* Sağ Taraf: İletişim Formu */}
          <Reveal delayMs={80}>
            <div className="bg-card p-6 sm:p-8 md:p-10 rounded-3xl border border-border/80 shadow-xl">
              {!isSubmitted ? (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 animate-in fade-in duration-300"
                >
                  <div className="space-y-1.5 pb-1">
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">
                      Ücretsiz Keşif Formu
                    </h3>
                    <p className="text-sm text-foreground/70">
                      Bilgilerinizi bırakın, parke ustamız size en uygun teklifle ulaşsın.
                    </p>
                  </div>

                  {/* Anti-spam Honeypot (görünmez) */}
                  <input
                    type="text"
                    name="website_check"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm font-medium"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {/* İsim Alanı */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Adınız ve Soyadınız</span>
                      <span className="text-primary">*</span>
                    </label>
                    <Input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Örn: Ahmet Demir"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-12 bg-background border-border/80 rounded-xl text-sm px-3.5"
                    />
                  </div>

                  {/* Telefon Alanı */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Telefon Numaranız</span>
                      <span className="text-primary">*</span>
                    </label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="Örn: 0535 000 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-12 bg-background border-border/80 rounded-xl text-sm px-3.5"
                    />
                  </div>

                  {/* İlçe Alanı */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-district" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                      <MapPinned className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Bulunduğunuz İlçe / Bölge</span>
                    </label>
                    <div className="relative">
                      <input
                        list="district-list"
                        id="contact-district"
                        type="text"
                        autoComplete="address-level2"
                        placeholder={
                          resolvedDistrict
                            ? `Örn: ${resolvedDistrict}`
                            : "İlçe seçin veya yazın (Örn: Pendik, Kartal, Maltepe...)"
                        }
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full h-12 bg-background rounded-xl border border-border/80 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-foreground transition-colors"
                      />
                      <datalist id="district-list">
                        {sortedDistricts.map((d) => (
                          <option key={d.slug} value={`${d.name} (${d.region === "Kocaeli" ? "Kocaeli" : "İstanbul"})`} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  {/* Mesaj Alanı */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Talebiniz / Yaklaşık Metrekare</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Örn: 90 m² salon ve odalara laminat parke döşeme + süpürgelik montajı."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full min-h-[88px] bg-background rounded-xl border border-border/80 p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none text-foreground transition-colors"
                    />
                  </div>

                  {/* KVKK Onay Kutusu */}
                  <div className="pt-1">
                    <label className="min-h-[44px] flex items-start gap-3 py-1 cursor-pointer text-xs text-foreground/75 select-none leading-relaxed">
                      <input
                        type="checkbox"
                        checked={formData.kvkkConsent}
                        onChange={(e) => setFormData({ ...formData, kvkkConsent: e.target.checked })}
                        className="mt-0.5 rounded border-border text-primary focus:ring-primary w-4 h-4 shrink-0"
                        required
                      />
                      <span>
                        Kişisel verilerimin teklif ve keşif amacıyla işlenmesine dair{' '}
                        <Link href="/aydinlatma-metni" target="_blank" className="text-primary underline underline-offset-2 hover:text-primary/80">
                          KVKK Aydınlatma Metni&apos;ni
                        </Link>{' '}
                        okudum ve kabul ediyorum. <span className="text-primary">*</span>
                      </span>
                    </label>
                  </div>

                  {/* Gönder Butonu */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full min-h-[48px] h-12 sm:h-13 rounded-full text-base font-semibold gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white shadow-md transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>WhatsApp ile Keşif Talebi Gönder</span>
                  </Button>

                  <div className="text-center pt-1">
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      onClick={() => trackPhoneCall('contact_form_fallback')}
                      className="min-h-[44px] text-xs sm:text-sm text-foreground/70 hover:text-primary transition-colors inline-flex items-center justify-center gap-1.5 px-2"
                    >
                      <span>Veya doğrudan arayın: {siteConfig.phone}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8 space-y-6 animate-in fade-in duration-300">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">
                      WhatsApp Keşif Mesajınız Hazır!
                    </h3>
                    <p className="text-foreground/75 text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
                      Teşekkür ederiz Sayın <strong className="text-foreground">{formData.name}</strong>. Bilgilerinizle hazırlanan mesaj WhatsApp&apos;ta açıldı. Açılır pencere engellendiyse aşağıdaki butonla tek tıkla gönderebilir veya doğrudan arayabilirsiniz.
                    </p>
                  </div>

                  <div className="pt-2 space-y-3">
                    <Button
                      size="lg"
                      className="w-full min-h-[48px] h-12 rounded-full gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white shadow-md"
                      asChild
                    >
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick('contact_success_fallback')}
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>WhatsApp&apos;ta Mesajı Gönder</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </Button>

                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full min-h-[48px] h-12 rounded-full gap-2 border-border/90 text-foreground hover:border-primary/50 hover:text-primary"
                      asChild
                    >
                      <a
                        href={`tel:${siteConfig.phoneRaw}`}
                        onClick={() => trackPhoneCall('contact_success_fallback')}
                      >
                        <Phone className="w-4 h-4" />
                        <span>Doğrudan Ara: {siteConfig.phone}</span>
                      </a>
                    </Button>

                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setIsSubmitted(false);
                      }}
                      className="min-h-[44px] text-xs sm:text-sm text-foreground/65 hover:text-foreground cursor-pointer"
                    >
                      Bilgileri Düzenle
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
