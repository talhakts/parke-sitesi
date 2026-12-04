"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Layers, Maximize2, X } from 'lucide-react'
import { getGalleryItems, type GalleryItem } from '@/data/gallery'
import { BeforeAfter } from '@/components/sections/BeforeAfter'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

interface GalleryProps {
  districtName?: string;
  districtSlug?: string;
}

type FilterCategory = 'tumu' | 'laminat' | 'supurgelik' | 'yenileme';

const FILTER_OPTIONS: ReadonlyArray<{ id: FilterCategory; label: string }> = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'laminat', label: 'Laminat' },
  { id: 'supurgelik', label: 'Süpürgelik' },
  { id: 'yenileme', label: 'Yenileme' },
];

function matchesCategory(project: GalleryItem, category: FilterCategory): boolean {
  if (category === 'tumu') return true;
  const normalized = `${project.service} ${project.title}`.toLocaleLowerCase('tr-TR');

  switch (category) {
    case 'laminat':
      return normalized.includes('laminat') || normalized.includes('derzli');
    case 'supurgelik':
      return normalized.includes('süpürgelik') || normalized.includes('lake') || normalized.includes('profil');
    case 'yenileme':
      return normalized.includes('yenileme');
    default:
      return true;
  }
}

export function Gallery({ districtName, districtSlug }: GalleryProps) {
  const projects = useMemo(
    () => getGalleryItems(districtSlug || districtName),
    [districtSlug, districtName]
  );

  const [activeCategory, setActiveCategory] = useState<FilterCategory>('tumu');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesCategory(project, activeCategory)),
    [projects, activeCategory]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      tumu: projects.length,
      laminat: 0,
      supurgelik: 0,
      yenileme: 0,
    };
    for (const project of projects) {
      if (matchesCategory(project, 'laminat')) counts.laminat += 1;
      if (matchesCategory(project, 'supurgelik')) counts.supurgelik += 1;
      if (matchesCategory(project, 'yenileme')) counts.yenileme += 1;
    }
    return counts;
  }, [projects]);

  const activeProject =
    selectedIndex !== null && filteredProjects[selectedIndex]
      ? filteredProjects[selectedIndex]
      : null;

  const openLightbox = useCallback((index: number) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setSelectedIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const handleCategoryChange = (category: FilterCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  const isOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isOpen) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeLightbox, showPrevious, showNext]);

  return (
    <>
      <section id="galeri" className="py-20 lg:py-28 bg-muted/40 border-y border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Reveal className="text-center mb-10 sm:mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border/80 text-primary text-xs font-semibold tracking-wide uppercase">
              <Layers className="w-3.5 h-3.5" />
              <span>Uygulama Portföyü</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Uygulama ve Referans <span className="text-primary">Galerisi</span>
            </h2>
            <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              {districtName
                ? `${districtName} bölgesinde sunduğumuz profesyonel parke döşeme ve süpürgelik işçiliği standartlarımızı inceleyin.`
                : "Yüksek standartlı laminat parke döşeme ve süpürgelik montajı işçiliklerimizden örnekler."}
            </p>
          </Reveal>

          {/* Kategori Filtre Çubuğu */}
          <div
            role="group"
            aria-label="Galeri kategori filtreleri"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              const count = categoryCounts[option.id];
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleCategoryChange(option.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-sm font-medium border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                    isActive
                      ? "bg-foreground text-background border-foreground shadow-sm"
                      : "bg-card text-foreground/80 border-border/80 hover:border-primary/50 hover:text-foreground"
                  )}
                >
                  <span>{option.label}</span>
                  <span
                    className={cn(
                      "text-xs tabular-nums px-1.5 py-0.5 rounded-full",
                      isActive
                        ? "bg-background/15 text-background"
                        : "bg-muted text-foreground/60"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`${project.title} görselini büyüt`}
                  className="group relative block w-full text-left aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border/80 shadow-sm hover:shadow-xl hover:border-primary/40 transition-[box-shadow,border-color] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Image
                    src={project.src}
                    alt={project.alt}
                    width={project.src.includes('g1.') ? 1530 : 2040}
                    height={project.src.includes('g1.') ? 2040 : 1144}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 pointer-events-none" />

                  <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-black/65 border border-white/15 text-[11px] font-mono font-medium text-white/90">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-black/65 border border-white/15 text-white flex items-center justify-center transition-colors duration-200 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col gap-2 pointer-events-none">
                    <span className="self-start inline-flex items-center px-2.5 py-1 rounded-md bg-[#141413]/90 border border-white/20 text-[#E8C56B] text-[11px] font-semibold tracking-wide uppercase">
                      {project.service}
                    </span>
                    <h3 className="text-white text-lg font-semibold tracking-tight leading-snug">
                      {project.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border/80 rounded-2xl p-10 text-center space-y-4">
              <p className="text-foreground/70">Bu kategoride gösterilecek proje bulunamadı.</p>
              <button
                type="button"
                onClick={() => handleCategoryChange('tumu')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
              >
                Tüm Projeleri Göster
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeProject && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 animate-in fade-in-0 duration-200"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            className="relative w-full max-w-5xl bg-card border border-border rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Üst Bilgi Çubuğu */}
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-border/80 bg-card">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-primary/15 text-primary text-xs font-semibold tracking-wide uppercase shrink-0">
                  {activeProject.service}
                </span>
                <span className="text-xs font-mono text-foreground/60 tabular-nums">
                  {selectedIndex + 1} / {filteredProjects.length}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Görseli kapat"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-border/80 bg-background text-foreground hover:bg-muted transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Büyütülmüş Görsel Alanı */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[64vh] bg-neutral-950 select-none">
              <Image
                src={activeProject.src}
                alt={activeProject.alt}
                width={activeProject.src.includes('g1.') ? 1530 : 2040}
                height={activeProject.src.includes('g1.') ? 2040 : 1144}
                loading="lazy"
                sizes="(max-width: 1024px) 95vw, 1024px"
                className="w-full h-full object-contain"
              />

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Önceki proje görseli"
                    className="hidden sm:inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/75 border border-white/20 text-white hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Sonraki proje görseli"
                    className="hidden sm:inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/75 border border-white/20 text-white hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Alt Açıklama ve Mobil Gezinme */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 bg-card border-t border-border/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <h3
                  id="gallery-lightbox-title"
                  className="text-lg sm:text-xl font-bold tracking-tight text-foreground"
                >
                  {activeProject.title}
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {activeProject.alt}
                </p>
              </div>

              {filteredProjects.length > 1 && (
                <div className="flex sm:hidden items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Önceki proje görseli"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-border/80 bg-background text-sm font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Önceki</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Sonraki proje görseli"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-border/80 bg-background text-sm font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    <span>Sonraki</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Gerçek fotoğraf onaylanınca görünür olan Önce/Sonra bileşeni */}
      <BeforeAfter />
    </>
  )
}
