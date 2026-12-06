/**
 * Parke Döşeme ve İşçilik Fiyatları Veri Dosyası (2026)
 *
 * Tüm rakamlar 2026 İstanbul şeffaf tahmini referans aralığıdır.
 * Kesin fiyat, ücretsiz yerinde lazer keşif ve şap/nem kontrolü sonrası netleşir.
 */

export type PackageType = 'iscilik' | 'anahtar_teslim';

export type ParquetType = '8mm_laminat' | '10mm_derzli' | 'baliksirti' | 'spc_lvt';

export interface ParquetOptionMeta {
  id: ParquetType;
  label: string;
  shortLabel: string;
  description: string;
  laborPerM2: { min: number; max: number };
  turnkeyPerM2: { min: number; max: number };
}

export const PARQUET_OPTIONS: ReadonlyArray<ParquetOptionMeta> = [
  {
    id: '8mm_laminat',
    label: '8 mm Standart Laminat',
    shortLabel: '8 mm Laminat',
    description: 'Ekonomik ve yaygın konut çözümü (AC3 / AC4)',
    laborPerM2: { min: 150, max: 250 },
    turnkeyPerM2: { min: 650, max: 900 },
  },
  {
    id: '10mm_derzli',
    label: '10 mm Derzli (AC4 / AC5)',
    shortLabel: '10 mm Derzli',
    description: 'V kanallı, yüksek aşınma dayanımlı seri',
    laborPerM2: { min: 180, max: 280 },
    turnkeyPerM2: { min: 800, max: 1150 },
  },
  {
    id: 'baliksirti',
    label: 'Balıksırtı / Chevron',
    shortLabel: 'Balıksırtı / Chevron',
    description: 'Açılı geometrik kesim ve yüksek hassasiyetli montaj',
    laborPerM2: { min: 380, max: 580 },
    turnkeyPerM2: { min: 1100, max: 1650 },
  },
  {
    id: 'spc_lvt',
    label: 'SPC / LVT Zemin',
    shortLabel: 'SPC / LVT',
    description: 'Suya dayanıklı, mutfak ve antre uyumlu kilitli zemin',
    laborPerM2: { min: 220, max: 340 },
    turnkeyPerM2: { min: 950, max: 1450 },
  },
];

export const CALCULATOR_DISTRICTS: ReadonlyArray<string> = [
  'Pendik',
  'Kartal',
  'Maltepe',
  'Gebze',
  'Tuzla',
  'Kadıköy',
  'Ataşehir',
  'Ümraniye',
  'Üsküdar',
  'Çekmeköy',
  'Sancaktepe',
  'Sultanbeyli',
  'Beykoz',
  'Darıca',
  'Çayırova',
  'Diğer İstanbul',
  'Diğer Kocaeli',
];

export function resolveCalculatorDistrict(defaultDistrict?: string): string {
  const trimmed = defaultDistrict?.trim();
  if (!trimmed) return 'Pendik';
  const normalized = trimmed.toLocaleLowerCase('tr-TR');
  const exactMatch = CALCULATOR_DISTRICTS.find(
    (item) => item.toLocaleLowerCase('tr-TR') === normalized
  );
  return exactMatch ?? trimmed;
}

export function getCalculatorDistrictOptions(defaultDistrict?: string): string[] {
  const resolved = resolveCalculatorDistrict(defaultDistrict);
  if (CALCULATOR_DISTRICTS.includes(resolved)) {
    return [...CALCULATOR_DISTRICTS];
  }
  return [resolved, ...CALCULATOR_DISTRICTS];
}

export interface PricingConfig {
  lastUpdated: string | null;
  isPricingActive: boolean;

  // Birim İşçilik Fiyatları (TL — 2026 tahmini aralık)
  labor: {
    laminatePerM2: {
      min: number | null;
      max: number | null;
    };
    skirtingPerMeter: {
      min: number | null;
      max: number | null;
    };
    removalPerM2: {
      min: number | null;
      max: number | null;
    };
    levelingPerM2: {
      min: number | null;
      max: number | null;
    };
  };

  // Hesaplama Katsayıları ve Çarpanlar
  multipliers: {
    furnishedHomePercent: number | null;
    highFloorPercent: number | null;
    noElevatorPercent: number | null;
  };

  // Örnek Daire Senaryoları (Boş daire standart işçilik)
  sampleFlats: Array<{
    m2: number;
    title: string;
    description: string;
  }>;
}

export const pricingData: PricingConfig = {
  lastUpdated: "2026 Güncel",
  isPricingActive: true,

  labor: {
    laminatePerM2: {
      min: 150,
      max: 250,
    },
    skirtingPerMeter: {
      min: 80,
      max: 140,
    },
    removalPerM2: {
      min: 50,
      max: 100,
    },
    levelingPerM2: {
      min: null, // Zemin kotuna göre ücretsiz keşifte netleşir
      max: null,
    },
  },

  multipliers: {
    furnishedHomePercent: 15,
    highFloorPercent: 0,
    noElevatorPercent: 5,
  },

  sampleFlats: [
    {
      m2: 50,
      title: "1+1 Daire (50 m²)",
      description: "Salon ve 1 yatak odası laminat parke döşeme + süpürgelik montajı",
    },
    {
      m2: 80,
      title: "2+1 Daire (80 m²)",
      description: "Salon, 2 oda ve koridor laminat parke döşeme + süpürgelik montajı",
    },
    {
      m2: 100,
      title: "3+1 Daire (100 m²)",
      description: "Geniş salon, 3 oda ve koridor laminat parke döşeme + lake süpürgelik",
    },
  ],
};

/**
 * Fiyat verisinin girilip girilmediğini kontrol eder
 */
export function hasPricingData(): boolean {
  return (
    pricingData.isPricingActive &&
    pricingData.labor.laminatePerM2.min !== null &&
    pricingData.labor.laminatePerM2.min > 0
  );
}

export function getParquetOption(type: ParquetType): ParquetOptionMeta {
  return PARQUET_OPTIONS.find((item) => item.id === type) ?? PARQUET_OPTIONS[0];
}

export interface EstimateResult {
  minTotal: number;
  maxTotal: number;
  unitMin: number;
  unitMax: number;
  approxSkirtingMeters: number;
  baseMin: number;
  baseMax: number;
  skirtingMin: number;
  skirtingMax: number;
  removalMin: number;
  removalMax: number;
}

/**
 * Hesaplayıcı için 2026 tahmini tutar hesaplama fonksiyonu
 * Kesin fiyat ücretsiz keşif sonrası netleşir.
 */
export function calculateEstimate(params: {
  m2: number;
  evDurumu: 'bos' | 'esyali';
  kat?: string;
  asansor?: boolean;
  eskiParke: boolean;
  supurgelik: boolean;
  paketTipi?: PackageType;
  parkeTipi?: ParquetType;
}): EstimateResult | null {
  if (!hasPricingData() || !params.m2 || params.m2 <= 0) {
    return null;
  }

  const paketTipi: PackageType = params.paketTipi ?? 'iscilik';
  const parquetOption = getParquetOption(params.parkeTipi ?? '8mm_laminat');

  const rate =
    paketTipi === 'anahtar_teslim'
      ? parquetOption.turnkeyPerM2
      : parquetOption.laborPerM2;

  let baseMin = params.m2 * rate.min;
  let baseMax = params.m2 * rate.max;

  // Eşyalı ev çarpanı
  if (params.evDurumu === 'esyali' && pricingData.multipliers.furnishedHomePercent) {
    const factor = 1 + pricingData.multipliers.furnishedHomePercent / 100;
    baseMin *= factor;
    baseMax *= factor;
  }

  // Asansörsüz 3. kat ve üzeri taşıma payı
  if (
    params.kat === '3+' &&
    params.asansor === false &&
    pricingData.multipliers.noElevatorPercent
  ) {
    const factor = 1 + pricingData.multipliers.noElevatorPercent / 100;
    baseMin *= factor;
    baseMax *= factor;
  }

  // Eski parke sökümü
  let removalMin = 0;
  let removalMax = 0;
  if (params.eskiParke && pricingData.labor.removalPerM2.min) {
    removalMin = params.m2 * pricingData.labor.removalPerM2.min;
    removalMax =
      params.m2 *
      (pricingData.labor.removalPerM2.max ?? pricingData.labor.removalPerM2.min);
  }

  // Süpürgelik montajı (sadece işçilik paketinde ayrı kalem; anahtar teslimde yaklaşık tül metre gösterilir)
  const approxSkirtingMeters = Math.round(params.m2 * 0.9);
  let skirtingMin = 0;
  let skirtingMax = 0;
  if (
    params.supurgelik &&
    paketTipi === 'iscilik' &&
    pricingData.labor.skirtingPerMeter.min
  ) {
    skirtingMin = approxSkirtingMeters * pricingData.labor.skirtingPerMeter.min;
    skirtingMax =
      approxSkirtingMeters *
      (pricingData.labor.skirtingPerMeter.max ?? pricingData.labor.skirtingPerMeter.min);
  }

  const minTotal = baseMin + removalMin + skirtingMin;
  const maxTotal = baseMax + removalMax + skirtingMax;

  return {
    minTotal: Math.round(minTotal / 50) * 50,
    maxTotal: Math.round(maxTotal / 50) * 50,
    unitMin: rate.min,
    unitMax: rate.max,
    approxSkirtingMeters,
    baseMin: Math.round(baseMin / 50) * 50,
    baseMax: Math.round(baseMax / 50) * 50,
    skirtingMin: Math.round(skirtingMin / 50) * 50,
    skirtingMax: Math.round(skirtingMax / 50) * 50,
    removalMin: Math.round(removalMin / 50) * 50,
    removalMax: Math.round(removalMax / 50) * 50,
  };
}
