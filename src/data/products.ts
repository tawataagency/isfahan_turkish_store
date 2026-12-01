import type { CategoryId } from './categories';

import watchChronographImg from '../assets/images/product_watch_chronograph_1796140941003.jpg';
import runningShoesImg from '../assets/images/product_running_shoes_1796140941759.jpg';
import leatherShoesImg from '../assets/images/product_leather_shoes_1796140942689.jpg';
import wheySupplementImg from '../assets/images/product_whey_supplement_1796140941651.jpg';
import omegaHealthImg from '../assets/images/product_omega_health_1796140941587.jpg';
import sportWatchSvg from '../assets/images/product_sport_watch.svg';
import creatineTubSvg from '../assets/images/product_creatine_tub.svg';
import multivitaminBoxSvg from '../assets/images/product_multivitamin_box.svg';
import collagenPowderSvg from '../assets/images/product_collagen_powder.svg';
import herbalDropsSvg from '../assets/images/product_herbal_drops.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  colorGroupLabel?: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  complianceNotice?: string;
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'its-watch-chronograph',
    title: 'ساعت مچی کرنوگراف استیل بند چرم (مدل نمونه)',
    englishModel: 'Classic Chrono 42mm',
    brandName: 'ساعت کلاسیک',
    categoryId: 'watches',
    categoryLabel: 'ساعت مچی',
    image: watchChronographImg,
    gallery: [watchChronographImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ساعت مچی عقربه‌ای دو موتوره کرنوگراف با قاب استیل برس‌خورده ۴۲ میلی‌متری و بند چرم دوخت‌دار.',
    fullDescription:
      'این مدل نمونه برای نمایش جزئیات فنی ساعت‌های کلاسیک و روزمره در فروشگاه اصفهان ترکیش استور آماده شده است. قاب استیل ضدحساسیت، صفحه با خوانایی بالا و بند چرمی قابل تعویض ترکیب متعادلی برای استایل رسمی و نیمه‌رسمی فراهم می‌کند. تمامی مشخصات و قیمت‌ها جهت پیش‌نمایش فروشگاه هستند.',
    variants: [
      {
        id: 'chrono-brown-42',
        label: 'بند چرم قهوه‌ای · صفحه ذغالی ۴۲ میلی‌متر',
        colorName: 'قهوه‌ای تیره / صفحه ذغالی',
        colorHex: '#5c3a21',
        colorGroupLabel: 'انتخاب رنگ بند و صفحه',
        optionGroupLabel: 'قطر قاب',
        optionValue: '42mm · بند چرم طبیعی',
        price: 6850000,
        originalPrice: 7600000,
        stock: 6,
        image: watchChronographImg,
      },
      {
        id: 'chrono-black-40',
        label: 'بند مشکی · صفحه ذغالی ۴۰ میلی‌متر',
        colorName: 'مشکی مات / صفحه ذغالی',
        colorHex: '#27272a',
        colorGroupLabel: 'انتخاب رنگ بند و صفحه',
        optionGroupLabel: 'قطر قاب',
        optionValue: '40mm · بند چرم کلاسیک',
        price: 6490000,
        originalPrice: 7200000,
        stock: 4,
        image: watchChronographImg,
      },
      {
        id: 'chrono-olive-42',
        label: 'بند زیتونی · صفحه نقره‌ای ۴۲ میلی‌متر',
        colorName: 'زیتونی تیره',
        colorHex: '#3e4837',
        colorGroupLabel: 'انتخاب رنگ بند و صفحه',
        optionGroupLabel: 'قطر قاب',
        optionValue: '42mm · نسخه محدود نمونه',
        price: 7100000,
        stock: 0,
        image: watchChronographImg,
      },
    ],
    specs: [
      { label: 'نوع موتور (نمونه)', value: 'کوارتز کرنوگراف ژاپنی' },
      { label: 'جنس قاب', value: 'استیل ضدزنگ ۳۱۶L برس‌خورده' },
      { label: 'قطر قاب', value: '۴۰ یا ۴۲ میلی‌متر (بسته به نسخه)' },
      { label: 'نوع بند', value: 'چرم دوخت‌دار با قفل سگکی استیل' },
      { label: 'مقاومت در برابر آب', value: '۵ATM (مناسب شست‌وشوی روزمره، بدون غواصی)' },
    ],
    faqs: [
      {
        question: 'آیا بند ساعت قابلیت تعویض با بندهای استاندارد را دارد؟',
        answer: 'بله، این مدل نمونه با پین استاندارد ۲۰ میلی‌متری طراحی شده و امکان تعویض بند در ساعت‌فروشی‌ها را دارد.',
      },
      {
        question: 'آیا مشخصات این ساعت قطعی و نهایی هستند؟',
        answer: 'اطلاعات درج‌شده در این پیش‌نمایش نمونه هستند و پیش از عرضه نهایی قابل به‌روزرسانی با مشخصات کالای موجود خواهند بود.',
      },
    ],
  },
  {
    id: 'its-shoes-running',
    title: 'کفش ورزشی دویدن رویه بافت تنفس‌پذیر (مدل نمونه)',
    englishModel: 'AeroStride Knit Runner',
    brandName: 'کفش ورزشی',
    categoryId: 'shoes',
    categoryLabel: 'کفش ورزشی و چرم',
    image: runningShoesImg,
    gallery: [runningShoesImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب ورزشکاران',
    bestSellerRank: 2,
    shortDescription:
      'کتانی سبک مخصوص دویدن و پیاده‌روی طولانی با رویه مشبک تنفس‌پذیر و میانه فوم جاذب ضربه.',
    fullDescription:
      'کفش ورزشی نمونه AeroStride برای تمرینات باشگاهی، دویدن در مسیرهای شهری و پیاده‌روی روزانه طراحی شده است. رویه بافت مهندسی‌شده جریان هوا را حفظ می‌کند و زیره چندلایه فشار روی پاشنه و زانو را کاهش می‌دهد. جزئیات سایز و موجودی به‌صورت نمونه نمایش داده می‌شوند.',
    variants: [
      {
        id: 'run-charcoal-41',
        label: 'نوک‌مدادی / زیره سفید · سایز ۴۱',
        colorName: 'نوک‌مدادی',
        colorHex: '#3f3f46',
        colorGroupLabel: 'انتخاب رنگ',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۱ (۲۶ سانتی‌متر)',
        price: 3890000,
        originalPrice: 4350000,
        stock: 8,
        image: runningShoesImg,
      },
      {
        id: 'run-charcoal-42',
        label: 'نوک‌مدادی / زیره سفید · سایز ۴۲',
        colorName: 'نوک‌مدادی',
        colorHex: '#3f3f46',
        colorGroupLabel: 'انتخاب رنگ',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲ (۲۶.۵ سانتی‌متر)',
        price: 3890000,
        originalPrice: 4350000,
        stock: 11,
        image: runningShoesImg,
      },
      {
        id: 'run-charcoal-43',
        label: 'نوک‌مدادی / زیره سفید · سایز ۴۳',
        colorName: 'نوک‌مدادی',
        colorHex: '#3f3f46',
        colorGroupLabel: 'انتخاب رنگ',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۳ (۲۷.۵ سانتی‌متر)',
        price: 3890000,
        originalPrice: 4350000,
        stock: 5,
        image: runningShoesImg,
      },
      {
        id: 'run-olive-42',
        label: 'زیتونی تیره · سایز ۴۲',
        colorName: 'زیتونی تیره',
        colorHex: '#4b5542',
        colorGroupLabel: 'انتخاب رنگ',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲ (۲۶.۵ سانتی‌متر)',
        price: 3990000,
        stock: 3,
        image: runningShoesImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'بافت مهندسی‌شده (Engineered Mesh) تنفس‌پذیر' },
      { label: 'جنس زیره میانی', value: 'فوم سبک EVA با جذب شوک پاشنه' },
      { label: 'کاربری', value: 'دویدن، تمرینات هوازی و پیاده‌روی روزمره' },
      { label: 'کفی داخلی', value: 'قابل شست‌وشو و تعویض با فرم قوس‌دار' },
    ],
    faqs: [
      {
        question: 'چگونه سایز مناسب را انتخاب کنیم؟',
        answer: 'در پیش‌نمایش سایزهای استاندارد اروپایی (EU) همراه با طول کفی بر حسب سانتی‌متر درج شده تا انتخاب دقیق‌تری داشته باشید.',
      },
    ],
  },
  {
    id: 'its-whey-protein',
    title: 'مکمل پروتئین وی ایزوله ۹۰۰ گرمی (مدل نمونه تغذیه ورزشی)',
    englishModel: 'Whey Protein Isolate 900g',
    brandName: 'مکمل ورزشی',
    categoryId: 'supplements',
    categoryLabel: 'مکمل‌های ورزشی و تغذیه‌ای',
    image: wheySupplementImg,
    gallery: [wheySupplementImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پودر پروتئین وی با حلالیت سریع مناسب ریکاوری عضلانی پس از تمرینات مقاومتی و استقامتی.',
    fullDescription:
      'این کالا نمونه نمایشی برای دسته مکمل‌های ورزشی و تغذیه‌ای در اصفهان ترکیش استور است. مناسب برای ورزشکاران و افرادی که به دنبال تأمین پروتئین روزانه در کنار رژیم غذایی متعادل هستند. مقادیر، وزن و طعم‌ها در این نسخه به‌عنوان داده نمونه ارائه شده‌اند.',
    complianceNotice:
      'مکمل‌های ورزشی جایگزین تغذیه سالم و متنوع نیستند. پیش از شروع مصرف، به‌ویژه در صورت وجود بیماری زمینه‌ای، با پزشک یا متخصص تغذیه مشورت کنید.',
    variants: [
      {
        id: 'whey-choco-900',
        label: 'طعم شکلات تلخ · ۹۰۰ گرم (۳۰ سروینگ)',
        colorName: 'شکلات تلخ',
        colorHex: '#4a2c2a',
        colorGroupLabel: 'انتخاب طعم',
        optionGroupLabel: 'وزن بسته',
        optionValue: '۹۰۰ گرم · ۳۰ سروینگ',
        price: 2950000,
        originalPrice: 3300000,
        stock: 14,
        image: wheySupplementImg,
      },
      {
        id: 'whey-vanilla-900',
        label: 'طعم وانیل · ۹۰۰ گرم (۳۰ سروینگ)',
        colorName: 'وانیل کلاسیک',
        colorHex: '#e6d3a7',
        colorGroupLabel: 'انتخاب طعم',
        optionGroupLabel: 'وزن بسته',
        optionValue: '۹۰۰ گرم · ۳۰ سروینگ',
        price: 2950000,
        originalPrice: 3300000,
        stock: 9,
        image: wheySupplementImg,
      },
      {
        id: 'whey-choco-1800',
        label: 'طعم شکلات تلخ · ۱۸۰۰ گرم (۶۰ سروینگ)',
        colorName: 'شکلات تلخ',
        colorHex: '#4a2c2a',
        colorGroupLabel: 'انتخاب طعم',
        optionGroupLabel: 'وزن بسته',
        optionValue: '۱۸۰۰ گرم · ۶۰ سروینگ',
        price: 5450000,
        stock: 4,
        image: wheySupplementImg,
      },
    ],
    specs: [
      { label: 'نوع فرآورده', value: 'پودر پروتئین وی ایزوله (نمونه)' },
      { label: 'پروتئین در هر سروینگ', value: 'حدود ۲۴ گرم در پیمانه ۳۰ گرمی (نمونه)' },
      { label: 'روش نگهداری', value: 'در جای خشک، خنک و دور از نور مستقیم آفتاب' },
      { label: 'رده مصرف', value: 'بزرگسالان و ورزشکاران' },
    ],
    faqs: [
      {
        question: 'بهترین زمان مصرف مکمل پروتئین چه زمانی است؟',
        answer: 'معمولاً طی ۳۰ تا ۶۰ دقیقه پس از تمرین ورزشی یا بر اساس برنامه تنظیم‌شده توسط مربی و متخصص تغذیه مصرف می‌شود.',
      },
    ],
  },
  {
    id: 'its-omega3-health',
    title: 'کپسول ژله‌ای امگا ۳ خالص ۱۰۰۰ میلی‌گرم ۶۰ عددی (نمونه)',
    englishModel: 'Omega-3 Fish Oil 1000mg',
    brandName: 'سلامت‌محور',
    categoryId: 'health',
    categoryLabel: 'محصولات دارویی و سلامت‌محور',
    image: omegaHealthImg,
    gallery: [omegaHealthImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'فرآورده تغذیه‌ای حاوی اسیدهای چرب ضروری EPA و DHA در بطری شیشه‌ای تیره محافظ نور.',
    fullDescription:
      'این محصول نمونه، نمایشی از چگونگی عرضه شفاف محصولات دارویی و سلامت‌محور در اصفهان ترکیش استور با رعایت ضوابط قانونی است. بطری کهربایی برای محافظت از اسیدهای چرب در برابر نور و اکسیداسیون در نظر گرفته شده است.',
    complianceNotice:
      'رعایت ضوابط قانونی: این فرآورده داروی درمانی نیست. در صورت مصرف داروهای رقیق‌کننده خون، بارداری یا بیماری خاص، پیش از مصرف با پزشک یا داروساز مشورت فرمایید.',
    variants: [
      {
        id: 'omega-60',
        label: 'بطری شیشه‌ای · ۶۰ عدد کپسول نرم',
        colorName: 'بسته ۶۰ عددی',
        colorHex: '#b45309',
        colorGroupLabel: 'انتخاب بسته',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: '۶۰ سافت‌ژل (مصرف ۱ تا ۲ ماه)',
        price: 780000,
        originalPrice: 890000,
        stock: 22,
        image: omegaHealthImg,
      },
      {
        id: 'omega-120',
        label: 'بطری شیشه‌ای · ۱۲۰ عدد کپسول نرم',
        colorName: 'بسته ۱۲۰ عددی',
        colorHex: '#78350f',
        colorGroupLabel: 'انتخاب بسته',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: '۱۲۰ سافت‌ژل (بسته اقتصادی)',
        price: 1420000,
        stock: 10,
        image: omegaHealthImg,
      },
    ],
    specs: [
      { label: 'شکل دارویی / تغذیه‌ای', value: 'کپسول نرم (سافت‌ژل) خوراکی' },
      { label: 'ترکیب شاخص (نمونه)', value: 'روغن ماهی خالص حاوی EPA و DHA' },
      { label: 'نوع بسته‌بندی', value: 'بطری شیشه‌ای کهربایی با درپوش ایمن' },
      { label: 'شرایط نگهداری', value: 'دمای زیر ۲۵ درجه سانتی‌گراد و دور از دسترس کودکان' },
    ],
    faqs: [
      {
        question: 'آیا برای تهیه فرآورده‌های سلامت‌محور نیاز به رعایت ضوابط خاصی است؟',
        answer: 'بله، در عرضه آنلاین فرآورده‌های دارویی و مکمل‌های سلامت‌محور، درج هشدار مصرف، شرایط نگهداری و ارجاع به مشورت داروساز الزامی است.',
      },
    ],
  },
  {
    id: 'its-shoes-oxford',
    title: 'کفش چرم طبیعی مدل آکسفورد روزمره و رسمی (مدل نمونه)',
    englishModel: 'Anatolia Leather Oxford',
    brandName: 'کفش چرم',
    categoryId: 'shoes',
    categoryLabel: 'کفش ورزشی و چرم',
    image: leatherShoesImg,
    gallery: [leatherShoesImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کفش چرمی دست‌دوز با رنگ قهوه‌ای کنیاکی، آستر چرم نرم و پاشنه مقاوم مناسب استایل کلاسیک.',
    fullDescription:
      'کفش چرم آکسفورد نمونه با دوخت ظریف و چرم دانه طبیعی، انتخابی ماندگار برای محیط کار، مجالس رسمی و استایل روزمره شیک است. رنگ طبیعی چرم بدون فیلتر و ویرایش نمایش داده شده و سایزبندی به‌صورت نمونه قابل انتخاب است.',
    variants: [
      {
        id: 'ox-cognac-41',
        label: 'قهوه‌ای کنیاکی · سایز ۴۱',
        colorName: 'قهوه‌ای کنیاکی',
        colorHex: '#8b4513',
        colorGroupLabel: 'انتخاب رنگ چرم',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۱',
        price: 4650000,
        originalPrice: 5200000,
        stock: 4,
        image: leatherShoesImg,
      },
      {
        id: 'ox-cognac-42',
        label: 'قهوه‌ای کنیاکی · سایز ۴۲',
        colorName: 'قهوه‌ای کنیاکی',
        colorHex: '#8b4513',
        colorGroupLabel: 'انتخاب رنگ چرم',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲',
        price: 4650000,
        originalPrice: 5200000,
        stock: 7,
        image: leatherShoesImg,
      },
      {
        id: 'ox-espresso-43',
        label: 'قهوه‌ای تیره · سایز ۴۳',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#3e2723',
        colorGroupLabel: 'انتخاب رنگ چرم',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۳',
        price: 4750000,
        stock: 3,
        image: leatherShoesImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم طبیعی گاوی با بافت دانه طبیعی' },
      { label: 'جنس آستر و کفی', value: 'چرم تنفس‌پذیر با کفی طبی ملایم' },
      { label: 'زیره و پاشنه', value: 'چرم فشرده و لایه ضدلغزش پاشنه' },
      { label: 'نحوه نگهداری', value: 'استفاده از واکس هم‌رنگ و قالب چوبی کفش' },
    ],
    faqs: [
      {
        question: 'چگونه از چرم طبیعی کفش مراقبت کنیم؟',
        answer: 'پس از استفاده، گردوغبار را با برس نرم پاک کرده و هر چند هفته یک‌بار از کرم یا واکس تغذیه‌کننده چرم استفاده کنید.',
      },
    ],
  },
  {
    id: 'its-watch-sport',
    title: 'ساعت مچی اسپرت دیجیتال-آنالوگ مقاوم (مدل نمونه)',
    englishModel: 'TrailGuard Dual Sport',
    brandName: 'ساعت ورزشی',
    categoryId: 'watches',
    categoryLabel: 'ساعت مچی',
    image: sportWatchSvg,
    gallery: [sportWatchSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ساعت ورزشی با بند سیلیکونی ضدتعریق، نمایشگر دوگانه عقربه‌ای و دیجیتال و کرنومتر دقیق.',
    fullDescription:
      'مدل نمونه TrailGuard برای ورزشکاران و استفاده روزمره پرتحرک طراحی شده است. قاب مقاوم در برابر ضربه، بند سیلیکونی نرم و نمایشگر دیجیتال کم‌مصرف همراه با عقربه‌های شب‌تاب از ویژگی‌های نمونه این ساعت هستند.',
    variants: [
      {
        id: 'sport-black',
        label: 'مشکی مات / نشانگر کهربایی',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        colorGroupLabel: 'انتخاب رنگ بدنه',
        optionGroupLabel: 'اندازه قاب',
        optionValue: '۴۵ میلی‌متر · بند سیلیکونی',
        price: 3450000,
        originalPrice: 3900000,
        stock: 9,
        image: sportWatchSvg,
      },
      {
        id: 'sport-olive',
        label: 'زیتونی تاکتیکال',
        colorName: 'زیتونی تاکتیکال',
        colorHex: '#3e4837',
        colorGroupLabel: 'انتخاب رنگ بدنه',
        optionGroupLabel: 'اندازه قاب',
        optionValue: '۴۵ میلی‌متر · بند سیلیکونی',
        price: 3550000,
        stock: 5,
        image: sportWatchSvg,
      },
    ],
    specs: [
      { label: 'نمایش زمان', value: 'ترکیبی عقربه‌ای + صفحه دیجیتال LCD' },
      { label: 'امکانات نمونه', value: 'کرنومتر، تایمر تمرین و نور پس‌زمینه' },
      { label: 'جنس بند', value: 'سیلیکون نرم ضدحساسیت' },
      { label: 'مقاومت در برابر آب', value: '۱۰ATM (نمونه مناسب ورزش‌های آبی سطحی)' },
    ],
    faqs: [],
  },
  {
    id: 'its-creatine-mono',
    title: 'مکمل کراتین مونوهیدرات میکرونایزد ۳۰۰ گرمی (نمونه)',
    englishModel: 'Creatine Monohydrate 300g',
    brandName: 'مکمل ورزشی',
    categoryId: 'supplements',
    categoryLabel: 'مکمل‌های ورزشی و تغذیه‌ای',
    image: creatineTubSvg,
    gallery: [creatineTubSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'پودر کراتین بدون طعم با ذرات میکرونایزد برای کمک به افزایش توان در تمرینات قدرتی.',
    fullDescription:
      'مکمل نمونه کراتین مونوهیدرات جهت نمایش مشخصات تغذیه‌ای و نحوه درج نکات مصرف در فروشگاه اصفهان ترکیش استور طراحی شده است. بدون طعم و به‌راحتی قابل ترکیب با آب یا نوشیدنی ورزشی.',
    complianceNotice:
      'مصرف آب کافی در طول روز هنگام استفاده از مکمل‌های کراتین توصیه می‌شود. پیش از مصرف با پزشک یا کارشناس تغذیه مشورت کنید.',
    variants: [
      {
        id: 'creatine-300-unflavored',
        label: 'بدون طعم · ۳۰۰ گرم (۶۰ سروینگ ۵ گرمی)',
        colorName: 'بدون طعم',
        colorHex: '#1d4ed8',
        colorGroupLabel: 'نوع محصول',
        optionGroupLabel: 'وزن بسته',
        optionValue: '۳۰۰ گرم · ۶۰ سروینگ',
        price: 1380000,
        originalPrice: 1590000,
        stock: 18,
        image: creatineTubSvg,
      },
    ],
    specs: [
      { label: 'ترکیب اصلی', value: 'کراتین مونوهیدرات میکرونایزد (نمونه)' },
      { label: 'طعم', value: 'بدون طعم (Unflavored)' },
      { label: 'میزان هر سروینگ', value: '۵ گرم (۱ پیمانه)' },
      { label: 'نگهداری', value: 'درپوش پس از هر بار مصرف کاملاً بسته شود' },
    ],
    faqs: [],
  },
  {
    id: 'its-multivitamin-pack',
    title: 'قرص مولتی‌ویتامین کامل و مینرال روزانه ۳۰ عددی (نمونه)',
    englishModel: 'Daily Multi & Minerals 30 Tabs',
    brandName: 'سلامت‌محور',
    categoryId: 'health',
    categoryLabel: 'محصولات دارویی و سلامت‌محور',
    image: multivitaminBoxSvg,
    gallery: [multivitaminBoxSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'مکمل تغذیه‌ای روزانه شامل ویتامین‌های گروه B، ویتامین D3، روی و سلنیوم.',
    fullDescription:
      'فرآورده تغذیه‌ای نمونه برای کمک به جبران کمبودهای احتمالی ریزمغذی‌ها در برنامه روزانه. همراه با برگه راهنمای شرایط نگهداری و هشدارهای مصرف منطبق با ضوابط قانونی.',
    complianceNotice:
      'بیش از دوز روزانه توصیه‌شده مصرف نشود. این محصول جهت تشخیص، پیشگیری یا درمان بیماری طراحی نشده است.',
    variants: [
      {
        id: 'multi-30-std',
        label: 'بسته ۳۰ عددی · مصرف یک‌ماهه',
        colorName: 'بسته استاندارد ۳۰ عددی',
        colorHex: '#0f766e',
        colorGroupLabel: 'نوع بسته‌بندی',
        optionGroupLabel: 'تعداد قرص',
        optionValue: '۳۰ عدد قرص روکش‌دار',
        price: 540000,
        originalPrice: 620000,
        stock: 25,
        image: multivitaminBoxSvg,
      },
    ],
    specs: [
      { label: 'گروه فرآورده', value: 'مکمل ویتامینه و معدنی روزانه (نمونه)' },
      { label: 'تعداد در بسته', value: '۳۰ عدد قرص در قوطی و جعبه محافظ' },
      { label: 'روش مصرف عمومی', value: 'روزانه یک عدد همراه وعده غذایی (یا طبق نظر پزشک)' },
    ],
    faqs: [],
  },
  {
    id: 'its-collagen-marine',
    title: 'پودر کلاژن هیدرولیزشده همراه ویتامین C (مدل نمونه)',
    englishModel: 'Marine Collagen + Vit C',
    brandName: 'تغذیه و سلامت',
    categoryId: 'supplements',
    categoryLabel: 'مکمل‌های ورزشی و تغذیه‌ای',
    image: collagenPowderSvg,
    gallery: [collagenPowderSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'پودر پپتید کلاژن همراه با ویتامین C مناسب سلامت مفاصل و تغذیه روزانه.',
    fullDescription:
      'محصول نمونه کلاژن هیدرولیزشده در قوطی محافظ رطوبت، مناسب ترکیب در نوشیدنی‌های سرد یا ولرم. اطلاعات جدول تغذیه‌ای و موجودی در این نسخه نمایشی هستند.',
    complianceNotice:
      'در صورت داشتن حساسیت غذایی (به‌ویژه به فرآورده‌های دریایی)، پیش از مصرف برچسب ترکیبات را بررسی و با داروساز مشورت کنید.',
    variants: [
      {
        id: 'col-250-natural',
        label: 'طعم ملایم طبیعی · ۲۵۰ گرم',
        colorName: 'طبیعی بدون قند افزوده',
        colorHex: '#d6c3b1',
        colorGroupLabel: 'انتخاب طعم',
        optionGroupLabel: 'وزن قوطی',
        optionValue: '۲۵۰ گرم',
        price: 1690000,
        stock: 10,
        image: collagenPowderSvg,
      },
      {
        id: 'col-250-citrus',
        label: 'طعم مرکبات · ۲۵۰ گرم',
        colorName: 'طعم مرکبات',
        colorHex: '#e08e0b',
        colorGroupLabel: 'انتخاب طعم',
        optionGroupLabel: 'وزن قوطی',
        optionValue: '۲۵۰ گرم',
        price: 1750000,
        stock: 6,
        image: collagenPowderSvg,
      },
    ],
    specs: [
      { label: 'شکل فرآورده', value: 'پودر پپتید کلاژن محلول' },
      { label: 'ترکیب همراه', value: 'ویتامین C' },
      { label: 'وزن خالص', value: '۲۵۰ گرم' },
    ],
    faqs: [],
  },
  {
    id: 'its-herbal-wellness',
    title: 'قطره گیاهی تقویت آرامش و خواب ۵۰ میلی‌لیتر (نمونه)',
    englishModel: 'Botanical Calm Drops 50ml',
    brandName: 'سلامت‌محور',
    categoryId: 'health',
    categoryLabel: 'محصولات دارویی و سلامت‌محور',
    image: herbalDropsSvg,
    gallery: [herbalDropsSvg],
    hasVariants: false,
    shortDescription:
      'فرآورده گیاهی در شیشه قطره‌چکان‌دار کهربایی با عصاره استاندارد گیاهان دارویی.',
    fullDescription:
      'این قطره نمونه برای نمایش شیوه ارائه شفاف محصولات گیاهی و دارویی مجاز در فروشگاه اصفهان ترکیش استور تهیه شده است. بسته‌بندی شیشه‌ای تیره از پایداری عصاره محافظت می‌کند.',
    complianceNotice:
      'فرآورده‌های گیاهی نیز دارای تداخلات احتمالی هستند؛ پیش از مصرف در دوران بارداری، شیردهی یا هم‌زمان با داروهای آرام‌بخش با پزشک یا داروساز مشورت نمایید.',
    variants: [
      {
        id: 'herbal-50ml',
        label: 'شیشه قطره‌چکان‌دار ۵۰ میلی‌لیتر',
        colorName: 'حجم ۵۰ میلی‌لیتر',
        colorHex: '#4d7c0f',
        colorGroupLabel: 'حجم بطری',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۵۰ml · شیشه کهربایی',
        price: 390000,
        originalPrice: 440000,
        stock: 15,
        image: herbalDropsSvg,
      },
    ],
    specs: [
      { label: 'حجم خالص', value: '۵۰ میلی‌لیتر' },
      { label: 'نوع درپوش', value: 'پیپت شیشه‌ای مدرج' },
      { label: 'نگهداری', value: 'دور از نور و در دمای محیط' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
