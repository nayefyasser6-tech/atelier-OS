import { cookies } from 'next/headers';
import type { PublicLang } from '@/lib/i18n/public-pages';

export function getPublicLang(): PublicLang {
  const value = cookies().get('public_lang')?.value;
  if (value === 'tr' || value === 'en' || value === 'ar') {
    return value;
  }
  return 'ar';
}