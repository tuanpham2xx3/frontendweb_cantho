'use client';

import { usePathname, useRouter } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Key } from "react";

export default function LanguageSwitcher() {
    const pathname = usePathname();
    const router = useRouter();

    const switchLanguage = (locale: string) => {
        const newPathname = pathname.replace(/^\/[a-z]{2}/, `/${locale}`);
        router.push(newPathname);
    };

    return (
        <div className="flex gap-2">
            {routing.locales.map((locale: string) => (
                <button
                    key={locale}
                    onClick={() => switchLanguage(locale)}
                    className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
                >
                    {locale === 'vi' ? '🇻🇳 Tiếng Việt' : '🇬🇧 English'}
                </button>
            ))}
        </div>
    );
}
