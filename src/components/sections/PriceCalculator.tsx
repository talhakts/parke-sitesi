"use client"

import React, { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import * as z from 'zod'
import { Calculator, Phone, MessageCircle, AlertCircle } from 'lucide-react'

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
import { calculateEstimate, hasPricingData } from '@/data/pricing'

const M2_PRESETS = [50, 80, 100, 120] as const

const formSchema = z.object({
  m2: z.number().min(1, "En az 1 m² girmelisiniz").max(1000, "Çok yüksek bir değer girdiniz"),
  evDurumu: z.enum(["bos", "esyali"]),
  kat: z.string(),
  asansor: z.boolean(),
  eskiParke: z.boolean(),
  supurgelik: z.boolean(),
  il: z.string().min(2, "İl giriniz"),
  ilce: z.string().min(2, "İlçe giriniz"),
})

export function PriceCalculator() {
  const [estimateResult, setEstimateResult] = useState<{
    minTotal: number;
    maxTotal: number;
  } | null>(null)
  const [hasCalculated, setHasCalculated] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      m2: 0,
      evDurumu: "bos",
      kat: "0-2",
      asansor: false,
      eskiParke: false,
      supurgelik: true,
      il: "İstanbul",
      ilce: "",
    },
  })

  const watchedValues = useWatch({ control: form.control })

  const currentValues = {
    m2: watchedValues.m2 ?? 0,
    evDurumu: watchedValues.evDurumu ?? "bos",
    kat: watchedValues.kat ?? "0-2",
    asansor: watchedValues.asansor ?? false,
    eskiParke: watchedValues.eskiParke ?? false,
    supurgelik: watchedValues.supurgelik ?? true,
    il: watchedValues.il ?? "İstanbul",
    ilce: watchedValues.ilce ?? "",
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    setHasCalculated(true)
    const result = calculateEstimate(values)
    setEstimateResult(result)

    if (result) {
      trackCalculatorUsage(values.m2, result.minTotal)
    } else {
      trackCalculatorUsage(values.m2, 0)
    }
  }

  const pricingAvailable = hasPricingData();

  const whatsappCalcMessage = encodeURIComponent(
    `Merhaba Parke Ustam, web sitenizdeki hesaplayıcı üzerinden fiyat talebi oluşturmak istiyorum:\n` +
    `• Alan: ${currentValues.m2 || 0} m²\n` +
    `• Durum: ${currentValues.evDurumu === 'esyali' ? 'Eşyalı' : 'Boş'} Ev\n` +
    `• Konum: ${currentValues.ilce ? currentValues.ilce + ', ' : ''}${currentValues.il}\n` +
    `• Kat / Asansör: ${currentValues.kat}. kat / ${currentValues.asansor ? 'Asansör var' : 'Asansör yok'}\n` +
    `• Ek İşlemler: ${currentValues.eskiParke ? 'Eski parke sökümü var, ' : ''}${currentValues.supurgelik ? 'Süpürgelik montajı var' : ''}\n\n` +
    `Lazer metre ile yerinde ücretsiz keşif ve net işçilik teklifi rica ediyorum.`
  );

  return (
    <section id="hesaplama" className="py-20 lg:py-28 bg-muted/35 border-t border-border/60 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          <div className="lg:col-span-5 space-y-6">
            <Reveal className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border/80 text-primary font-semibold text-xs tracking-wide uppercase">
                <Calculator className="w-3.5 h-3.5" />
                <span>Hızlı & Şeffaf Fiyatlandırma</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
                Tahmini İşçilik <br />
                <span className="text-primary">Maliyetini Görün</span>
              </h2>
              <p className="text-base sm:text-lg text-foreground/70 leading-relaxed">
                Uygulama yapılacak alanın detaylarını girin. Parke döşeme, süpürgelik montajı ve zemin durumuna göre net işçilik teklifinizi hazırlayalım.
              </p>
            </Reveal>

            {hasCalculated && (
              <div className="mt-8 p-6 sm:p-7 bg-card rounded-3xl border-2 border-primary/35 shadow-xl relative overflow-hidden animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
                <div className="absolute top-0 inset-x-0 h-1 bg-primary" />

                {pricingAvailable && estimateResult ? (
                  <>
                    <p className="text-sm font-medium text-foreground/70 mb-2">
                      Tahmini İşçilik Tutarı ({currentValues.m2} m²)
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground tabular-nums">
                        {estimateResult.minTotal === estimateResult.maxTotal
                          ? estimateResult.minTotal.toLocaleString('tr-TR')
                          : `${estimateResult.minTotal.toLocaleString('tr-TR')} - ${estimateResult.maxTotal.toLocaleString('tr-TR')}`}
                      </span>
                      <span className="text-2xl text-primary font-semibold">TL</span>
                    </div>
                    <p className="text-xs text-foreground/60 mt-4">
                      * Sadece işçilik bedelidir. Kesin fiyat yerinde lazer ölçümüyle verilir.
                    </p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-primary font-semibold text-base">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{currentValues.m2} m² Alan İçin Ücretsiz Keşif Teklifi</span>
                    </div>
                    <p className="text-sm text-foreground/75 leading-relaxed">
                      Net işçilik bedeli mekanınızın mastar/şap durumu, kapı altı payları ve süpürgelik tül metresine göre netleşir. Sürpriz maliyet çıkmaması için ustamız yerinde ücretsiz keşif yapmaktadır.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border/70">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/80">
                    {currentValues.evDurumu === 'esyali' ? 'Eşyalı Ev' : 'Boş Ev'}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/80">
                    {currentValues.kat === '3+' ? '3. Kat ve Üzeri' : 'Giriş / 1-2. Kat'}
                  </span>
                  {currentValues.supurgelik && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/80">
                      Süpürgelik Montajı
                    </span>
                  )}
                  {currentValues.eskiParke && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-foreground/80">
                      Eski Parke Sökümü
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <Button
                    className="w-full flex-1 gap-2 rounded-xl h-12 font-semibold"
                    asChild
                    onClick={() => trackPhoneCall('calculator_result')}
                  >
                    <a href={`tel:${siteConfig.phoneRaw}`}>
                      <Phone className="w-4 h-4" /> Ustayı Ara: {siteConfig.phoneFormatted}
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full flex-1 gap-2 rounded-xl h-12 font-semibold border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                    asChild
                    onClick={() => trackWhatsAppClick('calculator_result')}
                  >
                    <a
                      href={`https://wa.me/${siteConfig.whatsappRaw}?text=${whatsappCalcMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4" /> WhatsApp&apos;tan Teklif İste
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <Card className="bg-card border border-border/80 rounded-3xl p-6 md:p-8 shadow-xl ring-0 gap-0">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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

                    <FormField
                      control={form.control}
                      name="kat"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-foreground">Kat Durumu</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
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

                  <FormField
                    control={form.control}
                    name="evDurumu"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <p className="text-sm font-semibold text-foreground leading-none">Ev Durumu</p>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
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
                                <span className="font-semibold text-sm text-foreground">Boş Ev</span>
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
                                <span className="font-semibold text-sm text-foreground">Eşyalı Ev</span>
                                <span className="text-xs font-normal text-foreground/60">Eşyalı alanda özenli kurulum</span>
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-3">
                    <span className="text-sm font-semibold text-foreground block">Ek Detaylar & İşlemler</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <FormField
                      control={form.control}
                      name="il"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-foreground">İl</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="İl (İstanbul / Kocaeli)"
                              className="h-11 rounded-xl border-border/80 bg-background px-3.5 text-base md:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="ilce"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-foreground">İlçe</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="İlçe (Örn: Pendik)"
                              className="h-11 rounded-xl border-border/80 bg-background px-3.5 text-base md:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-base font-semibold h-12 rounded-xl shadow-md hover:bg-primary/90 transition-colors cursor-pointer"
                  >
                    {pricingAvailable ? "Tahmini Fiyatı Hesapla" : "Ücretsiz Keşif ve Fiyat Teklifi İste"}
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
