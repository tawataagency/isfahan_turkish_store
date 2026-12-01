import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'watch'
  | 'footprints'
  | 'sparkles'
  | 'dumbbell'
  | 'zap'
  | 'heartPulse'
  | 'shieldPlus'
  | 'leaf';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-chrono',
    title: 'ساعت کلاسیک',
    icon: 'watch',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ساعت کرنوگراف استیل با بند چرم طبیعی',
        caption: 'تنوع رنگ بند قهوه‌ای، مشکی و زیتونی همراه با قاب ۴۰ و ۴۲ میلی‌متری.',
        accentLabel: 'استایل و زمان',
        targetProductId: 'its-watch-chronograph',
        gradientClass: 'from-[#283022] via-[#384330] to-[#1e241a]',
      },
      {
        id: 'st-1-2',
        headline: 'مشخصات شفاف پیش از انتخاب',
        caption: 'در صفحه کالا می‌توانید نوع موتور، جنس قاب و وضعیت موجودی هر رنگ را ببینید.',
        accentLabel: 'جزئیات محصول',
        targetProductId: 'its-watch-chronograph',
        gradientClass: 'from-[#1f261b] via-[#3e4837] to-[#242b1f]',
      },
    ],
  },
  {
    id: 'story-running',
    title: 'کتانی دویدن',
    icon: 'footprints',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'رویه بافت تنفس‌پذیر برای تمرین و پیاده‌روی',
        caption: 'کفش ورزشی AeroStride با سایزبندی استاندارد ۴۱ تا ۴۳ و زیره جاذب ضربه.',
        accentLabel: 'کفش ورزشی',
        targetProductId: 'its-shoes-running',
        gradientClass: 'from-[#272a26] via-[#3b4238] to-[#1b1e1a]',
      },
    ],
  },
  {
    id: 'story-leather',
    title: 'کفش چرم',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-3-1',
        headline: 'چرم طبیعی با رنگ واقعی کنیاکی و قهوه‌ای تیره',
        caption: 'مدل آکسفورد کلاسیک مناسب جلسات کاری، مجالس رسمی و استایل روزمره.',
        accentLabel: 'مد و استایل',
        targetProductId: 'its-shoes-oxford',
        gradientClass: 'from-[#332419] via-[#4a3525] to-[#231911]',
      },
    ],
  },
  {
    id: 'story-whey',
    title: 'پروتئین وی',
    icon: 'dumbbell',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پروتئین وی ایزوله مناسب ریکاوری پس از تمرین',
        caption: 'در بسته‌بندی‌های ۹۰۰ و ۱۸۰۰ گرمی با طعم‌های شکلات تلخ و وانیل.',
        accentLabel: 'تغذیه ورزشی',
        targetProductId: 'its-whey-protein',
        gradientClass: 'from-[#232924] via-[#384330] to-[#1c211c]',
      },
    ],
  },
  {
    id: 'story-creatine',
    title: 'کراتین خالص',
    icon: 'zap',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کراتین مونوهیدرات میکرونایزد بدون طعم',
        caption: 'پیشنهاد تغذیه‌ای برای افزایش توان در تمرینات قدرتی همراه با توصیه مصرف آب کافی.',
        accentLabel: 'توان و تمرین',
        targetProductId: 'its-creatine-mono',
        gradientClass: 'from-[#1f2933] via-[#313e4a] to-[#192028]',
      },
    ],
  },
  {
    id: 'story-omega',
    title: 'امگا ۳ سلامت',
    icon: 'heartPulse',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کپسول نرم امگا ۳ در بطری کهربایی محافظ نور',
        caption: 'عرضه فرآورده‌های سلامت‌محور با درج کامل هشدارهای قانونی و توصیه مشورت با داروساز.',
        accentLabel: 'سلامت‌محور',
        targetProductId: 'its-omega3-health',
        gradientClass: 'from-[#29231a] via-[#473720] to-[#1e1912]',
      },
    ],
  },
  {
    id: 'story-multi',
    title: 'مولتی‌ویتامین',
    icon: 'shieldPlus',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ویتامین‌ها و املاح مورد نیاز روزانه',
        caption: 'بسته ۳۰ عددی همراه با برگه راهنمای شرایط نگهداری و ضوابط مصرف.',
        accentLabel: 'پشتیبانی سلامت',
        targetProductId: 'its-multivitamin-pack',
        gradientClass: 'from-[#1a2e2b] via-[#274a45] to-[#152422]',
      },
    ],
  },
  {
    id: 'story-herbal',
    title: 'عصاره گیاهی',
    icon: 'leaf',
    slides: [
      {
        id: 'st-8-1',
        headline: 'قطره گیاهی آرامش در شیشه قطره‌چکان‌دار',
        caption: 'معرفی فرآورده‌های گیاهی مجاز با اطلاع‌رسانی شفاف درباره تداخلات احتمالی.',
        accentLabel: 'سلامت طبیعی',
        targetProductId: 'its-herbal-wellness',
        gradientClass: 'from-[#24331d] via-[#384e2d] to-[#1b2616]',
      },
    ],
  },
];
