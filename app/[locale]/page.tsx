import { getTranslations } from 'next-intl/server';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default async function HomePage() {
  const t = await getTranslations('HomePage');

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Language Switcher */}
        <div className="mb-8">
          <LanguageSwitcher />
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">{t('title')}</h1>
          <p className="text-lg text-gray-600">{t('description')}</p>
          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            {t('button')}
          </button>
        </div>
      </div>
    </div>
  );
}