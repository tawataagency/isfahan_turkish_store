export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accentGold: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  complianceNote: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'isfahan_turkish_store',
  persianName: 'اصفهان ترکیش استور',
  latinName: 'ISFAHAN TURKISH STORE',
  domainTitle: 'ساعت، کفش، مکمل‌های ورزشی و محصولات سلامت‌محور',
  slogan: 'اصالت استایل و تندرستی، در یک انتخاب',
  description:
    'پیش‌نمایش فروشگاه اینترنتی اصفهان ترکیش استور برای عرضه آنلاین انواع ساعت، کفش، مکمل‌های ورزشی و تغذیه‌ای، محصولات دارویی و سلامت‌محور، با رعایت ضوابط قانونی عرضه محصولات دارویی.',
  complianceNote:
    'عرضه فرآورده‌های سلامت‌محور و دارویی صرفاً در چارچوب ضوابط قانونی و با توصیه به مشورت با پزشک یا داروساز پیش از مصرف انجام می‌شود.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و شرایط عرضه در این نسخه صرفاً نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/436108146_1608624949871044_3007097112126335452_n_871426de.jpg`,
  palette: {
    primary: '#c27600',
    primaryHover: '#a36200',
    primarySoft: 'rgba(194, 118, 0, 0.11)',
    accentGold: '#f8b12e',
    secondary: '#2f5e39',
    background: '#f7f7f4',
    surface: '#ffffff',
    surfaceAlt: '#efefe9',
    text: '#1c2118',
    muted: '#5d6357',
    border: '#e2e3da',
    dark: '#3e4837',
    darkElevated: '#313a2b',
  },
  searchKeywords: [
    'ساعت کرنوگراف',
    'کفش دویدن',
    'کفش چرم',
    'پروتئین وی',
    'کراتین',
    'امگا ۳',
    'مولتی‌ویتامین',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
