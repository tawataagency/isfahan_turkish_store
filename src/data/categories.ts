export type CategoryId =
  | 'all'
  | 'watches'
  | 'shoes'
  | 'supplements'
  | 'health';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب ساعت، کفش، مکمل ورزشی و سلامت‌محور در پیش‌نمایش',
  },
  {
    id: 'watches',
    title: 'ساعت مچی',
    shortTitle: 'ساعت',
    description: 'ساعت‌های کرنوگراف کلاسیک، استیل و مدل‌های اسپرت مقاوم',
  },
  {
    id: 'shoes',
    title: 'کفش ورزشی و چرم',
    shortTitle: 'کفش',
    description: 'کتانی‌های ارگونومیک دویدن و کفش‌های چرم روزمره و رسمی',
  },
  {
    id: 'supplements',
    title: 'مکمل‌های ورزشی و تغذیه‌ای',
    shortTitle: 'مکمل ورزشی',
    description: 'پروتئین وی، کراتین، کلاژن و ترکیبات پشتیبان تمرین و تغذیه',
  },
  {
    id: 'health',
    title: 'محصولات دارویی و سلامت‌محور',
    shortTitle: 'سلامت‌محور',
    description: 'ویتامین‌ها، امگا ۳ و فرآورده‌های سلامت‌محور منطبق با ضوابط قانونی',
  },
];
