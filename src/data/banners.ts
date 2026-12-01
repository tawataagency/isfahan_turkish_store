import type { CategoryId } from './categories';

import heroCollectionImg from '../assets/images/hero_isfahan_collection_1796140940948.jpg';
import watchChronographImg from '../assets/images/product_watch_chronograph_1796140941003.jpg';
import runningShoesImg from '../assets/images/product_running_shoes_1796140941759.jpg';
import leatherShoesImg from '../assets/images/product_leather_shoes_1796140942689.jpg';
import wheySupplementImg from '../assets/images/product_whey_supplement_1796140941651.jpg';
import omegaHealthImg from '../assets/images/product_omega_health_1796140941587.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کلکسیون منتخب اصفهان ترکیش استور',
    title: 'استایل، ورزش و تندرستی در یک فروشگاه',
    subtitle:
      'عرضه انواع ساعت مچی، کفش ورزشی و چرم، مکمل‌های تغذیه‌ای و محصولات سلامت‌محور با شفافیت مشخصات.',
    ctaLabel: 'مشاهده ساعت کرنوگراف',
    targetProductId: 'its-watch-chronograph',
    image: heroCollectionImg,
    gradientBg: 'from-[#1f261b] via-[#2c3526] to-[#3e4837]',
  },
  {
    id: 'slide-watches-shoes',
    eyebrow: 'مد، استایل و حرکت روزانه',
    title: 'ساعت‌های کلاسیک و کفش‌های ارگونومیک',
    subtitle:
      'از کرنوگراف‌های استیل و چرم تا کتانی‌های سبک دویدن و کفش‌های چرم طبیعی در سایزبندی کامل نمونه.',
    ctaLabel: 'مشاهده کفش‌های فروشگاه',
    targetCategory: 'shoes',
    image: runningShoesImg,
    gradientBg: 'from-[#222720] via-[#343d2d] to-[#3e4837]',
  },
  {
    id: 'slide-supplements-health',
    eyebrow: 'تغذیه ورزشی و ضوابط دارویی',
    title: 'مکمل‌های ورزشی و فرآورده‌های سلامت‌محور',
    subtitle:
      'پروتئین وی، کراتین، امگا ۳ و ویتامین‌های روزانه همراه با نکات مصرف و رعایت ضوابط قانونی عرضه.',
    ctaLabel: 'مشاهده مکمل‌های ورزشی',
    targetCategory: 'supplements',
    image: wheySupplementImg,
    gradientBg: 'from-[#1d2b22] via-[#2b3c2d] to-[#3e4837]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-watches',
    tag: 'ساعت و استایل',
    title: 'ساعت‌های کرنوگراف و اسپرت',
    subtitle: 'تنوع بند و قطر قاب',
    categoryId: 'watches',
    image: watchChronographImg,
    surfaceGradient: 'from-[#283022] via-[#384330] to-[#4a573f]',
  },
  {
    id: 'quad-shoes',
    tag: 'کفش و حرکت',
    title: 'کتانی دویدن و چرم کلاسیک',
    subtitle: 'انتخاب دقیق سایز و رنگ',
    categoryId: 'shoes',
    image: leatherShoesImg,
    surfaceGradient: 'from-[#33291e] via-[#4a3928] to-[#5d4731]',
  },
  {
    id: 'quad-supplements',
    tag: 'تغذیه ورزشکاران',
    title: 'مکمل‌های ورزشی و پروتئین',
    subtitle: 'پروتئین وی، کراتین و کلاژن',
    categoryId: 'supplements',
    image: wheySupplementImg,
    surfaceGradient: 'from-[#232924] via-[#333c33] to-[#444e41]',
  },
  {
    id: 'quad-health',
    tag: 'سلامت‌محور و دارویی',
    title: 'ویتامین‌ها و مکمل‌های سلامت',
    subtitle: 'مطابق ضوابط قانونی عرضه',
    categoryId: 'health',
    image: omegaHealthImg,
    surfaceGradient: 'from-[#1f3328] via-[#2b4636] to-[#385844]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-chrono', name: 'Chronograph', subtitle: 'ساعت‌های استیل و بند چرم' },
  { id: 'c-sportwatch', name: 'Dual Sport', subtitle: 'ساعت‌های ورزشی مقاوم' },
  { id: 'c-runner', name: 'AeroStride', subtitle: 'کتانی دویدن و پیاده‌روی' },
  { id: 'c-leather', name: 'Anatolia Leather', subtitle: 'کفش چرم دست‌دوز و رسمی' },
  { id: 'c-whey', name: 'Whey Isolate', subtitle: 'پروتئین و ریکاوری عضلانی' },
  { id: 'c-creatine', name: 'Pure Creatine', subtitle: 'مکمل‌های توان و تمرین' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-omega', name: 'Omega-3 Care', subtitle: 'اسیدهای چرب و سلامت قلب' },
  { id: 'c-multi', name: 'Daily Multi', subtitle: 'ویتامین‌ها و مواد معدنی' },
  { id: 'c-collagen', name: 'Marine Collagen', subtitle: 'سلامت مفاصل و تغذیه' },
  { id: 'c-botanical', name: 'Botanical Drops', subtitle: 'فرآورده‌های گیاهی مجاز' },
  { id: 'c-style', name: 'Urban Style', subtitle: 'استایل روزمره آقایان و بانوان' },
  { id: 'c-wellness', name: 'Pharma Standard', subtitle: 'رعایت ضوابط عرضه دارویی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-watches',
    title: 'کلکسیون ساعت‌های کلاسیک و اسپرت',
    subtitle: 'مقایسه موتور، جنس قاب و رنگ بند پیش از سفارش',
    categoryId: 'watches',
    image: watchChronographImg,
  },
  {
    id: 'spot-shoes',
    title: 'کفش‌های دویدن و چرم روزمره',
    subtitle: 'انتخاب رنگ و سایز استاندارد با تصاویر طبیعی محصول',
    categoryId: 'shoes',
    image: runningShoesImg,
  },
];
