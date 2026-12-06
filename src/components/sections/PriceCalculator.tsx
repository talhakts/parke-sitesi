"use client"

import React, { useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import * as z from 'zod'
import { Calculator, Phone, MessageCircle, AlertCircle, Layers, MapPin, Package } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/config/site.config'
import { trackCalculatorUsage, trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics'
import {
  PARQUET_OPTIONS,
  calculateEstimate,
  getCalculatorDistrictOptions,
  getParquetOption,
  hasPricingData,
  resolveCalculatorDistrict,
  type EstimateResult,
  type PackageType,
  type ParquetType,
} from '@/data/pricing'

const M2_PRESETS = [50, 80, 100, 120] as const

const formSchema = z.object({
  paketTipi: z.enum(["iscilik", "anahtar_teslim"]),
  parkeTipi: z.enum(["8mm_laminat", "10mm_derzli", "baliksirti", "spc_lvt"]),
  m2: z.number().min(1, "En az 1 m² girmelisiniz").max(1000, "Çok yüksek bir değer girdiniz"),
  evDurumu: z.enum(["bos", "esyali"]),
  kat: z.string(),
  asansor: z.boolean(),
  eskiParke: z.boolean(),
  supurgelik: z.boolean(),
  ilce: z.string().min(2, "İlçe seçiniz"),
})

interface PriceCalculatorProps {
  defaultDistrict?: string;
}

export function PriceCalculator({ defaultDistrict }: PriceCalculatorProps = {}) {
  const initialDistrict = resolveCalculatorDistrict(defaultDistrict);
  const districtOptions = useMemo(
    () => getCalculatorDistrictOptions(defaultDistrict),
    [defaultDistrict]
  );

  const [estimateResult, setEstimateResult] = useState<EstimateResult | null>(() =>
    calculateEstimate({
      m2: 80,
      evDurumu: "bos",
      kat: "0-2",
      asansor: true,
      eskiParke: false,
      supurgelik: true,
      paketTipi: "iscilik",
      parkeTipi: "8mm_laminat",
    })
  )
  const [hasCalculated, setHasCalculated] = useState(true)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      paketTipi: "iscilik",
      parkeTipi: "8mm_laminat",
      m2: 80,
      evDurumu: "bos",
      kat: "0-2",
      asansor: true,
      eskiParke: false,
      supurgelik: true,
      ilce: initialDistrict,
    },
  })

  const watchedValues = useWatch({ control: form.control })

  const currentValues = useMemo(
    () => ({
      paketTipi: (watchedValues.paketTipi ?? "iscilik") as PackageType,
      parkeTipi: (watchedValues.parkeTipi ?? "8mm_laminat") as ParquetType,
      m2: watchedValues.m2 ?? 80,
      evDurumu: (watchedValues.evDurumu ?? "bos") as "bos" | "esyali",
      kat: watchedValues.kat ?? "0-2",
      asansor: watchedValues.asansor ?? true,
      eskiParke: watchedValues.eskiParke ?? false,
      supurgelik: watchedValues.supurgelik ?? true,
      ilce: watchedValues.ilce ?? initialDistrict,
    }),
    [watchedValues, initialDistrict]
  )

  const liveEstimate = useMemo(() => {
    if (!currentValues.m2 || currentValues.m2 < 1) return null;
    return calculateEstimate(currentValues);
  }, [currentValues])

  const displayedEstimate = liveEstimate ?? estimateResult;
  const activeParquetMeta = getParquetOption(currentValues.parkeTipi);
  const pricingAvailable = hasPricingData();

  function onSubmit(values: z.infer<typeof formSchema>) {
    setHasCalculated(true)
    const result = calculateEstimate(values)
    setEstimateResult(result)
    trackCalculatorUsage(values.m2, result ? result.minTotal : 0)
  }

  const packageLabel =
    currentValues.paketTipi === "anahtar_teslim"
      ? "Malzeme + İşçilik (Anahtar Teslim)"
      : "Sadece İşçilik";

  const estimateRangeText = displayedEstimate
    ? `${displayedEstimate.minTotal.toLocaleString('tr-TR')} TL – ${displayedEstimate.maxTotal.toLocaleString('tr-TR')} TL`
    : "Ücretsiz keşif ile netleşir";

  const whatsappCalcMessage = encodeURIComponent(
    `Merhaba Parke Ustam, hesaplayıcı üzerinden 2026 fiyat teklifi talep ediyorum:\n` +
    `• İlçe: ${currentValues.ilce}\n` +
    `• Paket: ${packageLabel}\n` +
    `• Parke Tipi: ${activeParquetMeta.label}\n` +
    `• Alan: ${currentValues.m2 || 0} m²\n` +
    `• Ev Durumu: ${currentValues.evDurumu === 'esyali' ? 'Eşyalı Daire' : 'Boş Daire'}\n` +
    `• Eski Parke Sökümü: ${currentValues.eskiParke ? 'Evet' : 'Hayır'}\n` +
    `• Süpürgelik Montajı: ${currentValues.supurgelik ? `Evet (~${displayedEstimate?.approxSkirtingMeters ?? Math.round((currentValues.m2 || 0) * 0.9)} mtül)` : 'Hayır'}\n` +
    `• 2026 Tahmini Aralık: ${estimateRangeText}\n\n` +
    `Yerinde ücretsiz lazer keşif ve net teklif için dönüşünüzü rica ederim.`
  )

  const handleWhatsAppOfferClick = () => {
    trackCalculatorUsage(currentValues.m2 || 0, displayedEstimate ? displayedEstimate.minTotal : 0)
    trackWhatsAppClick('calculator_result')
  }

  return (
    <section id="hesaplama" className="py-20 lg:py-28 bg-muted/35 border-t border-border/60 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Sol Sütun: Başlık ve Canlı Tahmini Maliyet Kartı */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border/80 text-primary font-semibold text-xs tracking-wide uppercase">
                <Calculator className="w-3.5 h-3.5" />
                <span>2026 İnteraktif Maliyet Hesaplayıcı</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
                Parke Döşeme <br />
                <span className="text-primary">Fiyatını Hesaplayın</span>
              </h2>
              <p className="text-base sm:text-lg text-foreground/70 leading-relaxed">
                Paket tipini, parke kalınlığını, metrekareyi ve ilçenizi seçin; 2026 tahmini fiyat aralığını anında görüp tek tıkla WhatsApp teklifi alın.
              </p>
            </Reveal>

            {hasCalculated && (
              <div className="mt-6 p-6 sm:p-7 bg-card rounded-3xl border-2 border-primary/35 shadow-xl relative overflow-hidden animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
                <div className="absolute top-0 inset-x-0 h-1 bg-primary" />

                {pricingAvailable && displayedEstimate ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <p className="text-sm font-semibold text-foreground/75">
                        2026 Tahmini Fiyat Aralığı ({currentValues.m2} m²)
                      </p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-semibold">
                        {displayedEstimate.unitMin}–{displayedEstimate.unitMax} TL/m²
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground tabular-nums">
                        {displayedEstimate.minTotal.toLocaleString('tr-TR')} – {displayedEstimate.maxTotal.toLocaleString('tr-TR')}
                      </span>
                      <span className="text-xl text-primary font-bold">TL</span>
                    </div>
                    <p className="text-xs font-medium text-foreground/80 mt-2.5 leading-relaxed bg-muted/50 rounded-lg px-3 py-2 border border-border/60">
                      {currentValues.m2} m² {currentValues.paketTipi === 'anahtar_teslim' ? 'anahtar teslim' : 'döşeme'} ({displayedEstimate.baseMin.toLocaleString('tr-TR')}–{displayedEstimate.baseMax.toLocaleString('tr-TR')} TL)
                      {displayedEstimate.skirtingMin > 0 && (
                        <> + ~{displayedEstimate.approxSkirtingMeters} mtül süpürgelik ({displayedEstimate.skirtingMin.toLocaleString('tr-TR')}–{displayedEstimate.skirtingMax.toLocaleString('tr-TR')} TL)</>
                      )}
                      {displayedEstimate.removalMin > 0 && (
                        <> + söküm ({displayedEstimate.removalMin.toLocaleString('tr-TR')}–{displayedEstimate.removalMax.toLocaleString('tr-TR')} TL)</>
                      )}
                    </p>
                    <p className="text-xs text-foreground/65 mt-2.5 leading-relaxed">
                      * 2026 şeffaf tahmini fiyat aralığıdır. Kesin fiyat, yerinde ücretsiz lazer keşif ve şap/nem ölçümü sonrası yazılı olarak netleşir.
                    </p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-primary font-semibold text-base">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>Ücretsiz Keşif ile Net Teklif</span>
                    </div>
                    <p className="text-sm text-foreground/75 leading-relaxed">
                      Alan bilgisini girdiğinizde tahmini 2026 fiyat aralığı anında hesaplanır.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border/70">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-semibold">
                    {currentValues.ilce}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/85">
                    {currentValues.paketTipi === 'anahtar_teslim' ? 'Malzeme + İşçilik' : 'Sadece İşçilik'}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/85">
                    {activeParquetMeta.shortLabel}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/85">
                    {currentValues.evDurumu === 'esyali' ? 'Eşyalı Daire' : 'Boş Daire'}
                  </span>
                  {currentValues.supurgelik && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/85">
                      Süpürgelik (~{displayedEstimate?.approxSkirtingMeters ?? Math.round((currentValues.m2 || 0) * 0.9)} mtül)
                    </span>
                  )}
                  {currentValues.eskiParke && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/85">
                      Eski Parke Sökümü
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-3 mt-6">
                  <Button
                    className="w-full min-w-0 gap-2 rounded-xl min-h-[48px] h-auto py-3 px-4 font-semibold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm transition-colors whitespace-normal text-center"
                    asChild
                    onClick={handleWhatsAppOfferClick}
                  >
                    <a
                      href={`https://wa.me/${siteConfig.whatsappRaw}?text=${whatsappCalcMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                      <span>WhatsApp&apos;tan Teklif İste</span>
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full min-w-0 gap-2 rounded-xl min-h-[44px] h-auto py-2.5 px-4 font-semibold border-border/90 text-foreground hover:border-primary/50 hover:text-primary transition-colors whitespace-normal text-center"
                    asChild
                    onClick={() => trackPhoneCall('calculator_result')}
                  >
                    <a href={`tel:${siteConfig.phoneRaw}`}>
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>Ustayı Ara: {siteConfig.phoneFormatted}</span>
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sağ Sütun: Hesaplama Formu */}
          <div className="lg:col-span-7">
            <Card className="bg-card border border-border/80 rounded-3xl p-6 md:p-8 shadow-xl ring-0 gap-0">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                  {/* 1. Paket Tipi */}
                  <FormField
                    control={form.control}
                    name="paketTipi"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <p className="text-sm font-semibold text-foreground leading-none flex items-center gap-1.5">
                          <Package className="w-4 h-4 text-primary shrink-0" />
                          <span>Paket Tipi</span>
                        </p>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                          >
                            <FormItem
                              className={cn(
                                "flex items-center space-y-0 rounded-xl border transition-colors",
                                field.value === "iscilik"
                                  ? "border-primary bg-primary/10"
                                  : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                              )}
                            >
                              <FormControl>
                                <RadioGroupItem value="iscilik" className="ml-4 shrink-0" />
                              </FormControl>
                              <FormLabel className="flex-1 min-h-[56px] flex flex-col justify-center py-3 pl-3 pr-4 cursor-pointer">
                                <span className="font-semibold text-sm text-foreground">Sadece İşçilik</span>
                                <span className="text-xs font-normal text-foreground/65">Parkeyi siz temin edersiniz</span>
                              </FormLabel>
                            </FormItem>

                            <FormItem
                              className={cn(
                                "flex items-center space-y-0 rounded-xl border transition-colors",
                                field.value === "anahtar_teslim"
                                  ? "border-primary bg-primary/10"
                                  : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                              )}
                            >
                              <FormControl>
                                <RadioGroupItem value="anahtar_teslim" className="ml-4 shrink-0" />
                              </FormControl>
                              <FormLabel className="flex-1 min-h-[56px] flex flex-col justify-center py-3 pl-3 pr-4 cursor-pointer">
                                <span className="font-semibold text-sm text-foreground">Malzeme + İşçilik</span>
                                <span className="text-xs font-normal text-foreground/65">Anahtar teslim tahmini aralık</span>
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* 2. Parke Tipi / Kalınlık */}
                  <FormField
                    control={form.control}
                    name="parkeTipi"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <p className="text-sm font-semibold text-foreground leading-none flex items-center gap-1.5">
                          <Layers className="w-4 h-4 text-primary shrink-0" />
                          <span>Parke Tipi / Kalınlık</span>
                        </p>
                        <FormControl>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="radiogroup" aria-label="Parke tipi seçimi">
                            {PARQUET_OPTIONS.map((option) => {
                              const isSelected = field.value === option.id;
                              const unitRange =
                                currentValues.paketTipi === "anahtar_teslim"
                                  ? option.turnkeyPerM2
                                  : option.laborPerM2;
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={isSelected}
                                  onClick={() => field.onChange(option.id)}
                                  className={cn(
                                    "text-left rounded-xl border p-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                                    isSelected
                                      ? "border-primary bg-primary/10"
                                      : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                                  )}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold text-foreground">
                                      {option.label}
                                    </span>
                                    <span className="text-[11px] font-mono font-semibold text-primary shrink-0">
                                      {unitRange.min}–{unitRange.max} TL
                                    </span>
                                  </div>
                                  <p className="text-xs text-foreground/65 mt-1 leading-snug">
                                    {option.description}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* 3. Metrekare ve İlçe */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <FormField
                      control={form.control}
                      name="m2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-foreground">Alan (m²)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              inputMode="numeric"
                              min={1}
                              max={1000}
                              placeholder="Örn: 80"
                              className="h-11 rounded-xl border-border/80 bg-background px-3.5 text-base md:text-sm font-medium"
                              value={field.value ? field.value : ''}
                              onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))}
                            />
                          </FormControl>
                          <div className="grid grid-cols-4 gap-2 pt-1.5" role="group" aria-label="Hızlı metrekare seçimi">
                            {M2_PRESETS.map((preset) => {
                              const isSelected = field.value === preset;
                              return (
                                <button
                                  key={preset}
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => form.setValue("m2", preset, { shouldValidate: true })}
                                  className={cn(
                                    "min-h-[44px] rounded-xl border text-xs font-semibold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                                    isSelected
                                      ? "border-primary bg-primary/10 text-primary"
                                      : "border-border/80 bg-muted/40 text-foreground/80 hover:border-primary/40 hover:text-foreground"
                                  )}
                                >
                                  {preset} m²
                                </button>
                              );
                            })}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="ilce"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                              <span>İlçe Seçimi</span>
                            </FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full data-[size=default]:h-11 rounded-xl border-border/80 bg-background px-3.5 text-sm font-medium">
                                  <SelectValue placeholder="İlçe seçin" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {districtOptions.map((district) => (
                                  <SelectItem key={district} value={district}>
                                    {district}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="kat"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold text-foreground">Kat Durumu</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full data-[size=default]:h-11 rounded-xl border-border/80 bg-background px-3.5 text-sm font-medium">
                                  <SelectValue placeholder="Kat seçin" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="0-2">Giriş / 1. Kat / 2. Kat</SelectItem>
                                <SelectItem value="3+">3. Kat ve Üzeri</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* 4. Ev Durumu */}
                  <FormField
                    control={form.control}
                    name="evDurumu"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <p className="text-sm font-semibold text-foreground leading-none">Daire Durumu</p>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                          >
                            <FormItem
                              className={cn(
                                "flex items-center space-y-0 rounded-xl border transition-colors",
                                field.value === "bos"
                                  ? "border-primary bg-primary/10"
                                  : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                              )}
                            >
                              <FormControl>
                                <RadioGroupItem value="bos" className="ml-4 shrink-0" />
                              </FormControl>
                              <FormLabel className="flex-1 min-h-[52px] flex flex-col justify-center py-3 pl-3 pr-4 cursor-pointer">
                                <span className="font-semibold text-sm text-foreground">Boş Daire</span>
                                <span className="text-xs font-normal text-foreground/60">Standart kesintisiz uygulama</span>
                              </FormLabel>
                            </FormItem>

                            <FormItem
                              className={cn(
                                "flex items-center space-y-0 rounded-xl border transition-colors",
                                field.value === "esyali"
                                  ? "border-primary bg-primary/10"
                                  : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                              )}
                            >
                              <FormControl>
                                <RadioGroupItem value="esyali" className="ml-4 shrink-0" />
                              </FormControl>
                              <FormLabel className="flex-1 min-h-[52px] flex flex-col justify-center py-3 pl-3 pr-4 cursor-pointer">
                                <span className="font-semibold text-sm text-foreground">Eşyalı Daire</span>
                                <span className="text-xs font-normal text-foreground/60">Oda oda özenli taşıma ve montaj</span>
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* 5. Ek İşlemler */}
                  <div className="space-y-3">
                    <span className="text-sm font-semibold text-foreground block">Ek İşlemler</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <FormField
                        control={form.control}
                        name="eskiParke"
                        render={({ field }) => (
                          <FormItem
                            className={cn(
                              "flex flex-row items-center space-y-0 rounded-xl border transition-colors min-h-[52px]",
                              field.value
                                ? "border-primary bg-primary/10"
                                : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                            )}
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="ml-3.5 shrink-0"
                              />
                            </FormControl>
                            <FormLabel className="flex-1 py-3.5 pl-3 pr-3.5 text-sm font-medium leading-snug cursor-pointer">
                              Eski Parke Sökümü
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="supurgelik"
                        render={({ field }) => (
                          <FormItem
                            className={cn(
                              "flex flex-row items-center space-y-0 rounded-xl border transition-colors min-h-[52px]",
                              field.value
                                ? "border-primary bg-primary/10"
                                : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                            )}
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="ml-3.5 shrink-0"
                              />
                            </FormControl>
                            <FormLabel className="flex-1 py-3.5 pl-3 pr-3.5 text-sm font-medium leading-snug cursor-pointer">
                              Süpürgelik Montajı
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="asansor"
                        render={({ field }) => (
                          <FormItem
                            className={cn(
                              "flex flex-row items-center space-y-0 rounded-xl border transition-colors min-h-[52px]",
                              field.value
                                ? "border-primary bg-primary/10"
                                : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30"
                            )}
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="ml-3.5 shrink-0"
                              />
                            </FormControl>
                            <FormLabel className="flex-1 py-3.5 pl-3 pr-3.5 text-sm font-medium leading-snug cursor-pointer">
                              Asansör Var
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-base font-semibold h-12 rounded-xl shadow-md hover:bg-primary/90 transition-colors cursor-pointer"
                  >
                    Tahmini Fiyatı Güncelle ve Kaydet
                  </Button>
                </form>
              </Form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
