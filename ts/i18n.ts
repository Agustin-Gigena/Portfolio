// ============================================
// i18n — Internationalization Module
// ============================================

(() => {
    type Lang = 'es' | 'en';

    const STORAGE_KEY = 'lang';
    const DEFAULT_LANG: Lang = 'es';

    function readStoredLang(): string | null {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch {
            return null;
        }
    }

    function storeLang(lang: Lang): void {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Storage can be blocked (private mode / privacy settings); switch in memory.
        }
    }

    function getInitialLang(): Lang {
        const saved = readStoredLang();
        if (saved === 'es' || saved === 'en') return saved;
        const browserLang = navigator.language.slice(0, 2);
        return browserLang === 'en' ? 'en' : DEFAULT_LANG;
    }

    function applyLang(lang: Lang): void {
        document.documentElement.setAttribute('lang', lang);

        document.querySelectorAll<HTMLElement>('[data-es]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) el.textContent = text;
        });

        document.querySelectorAll<HTMLElement>('[data-placeholder-es]').forEach(el => {
            const text = el.getAttribute(`data-placeholder-${lang}`);
            if (text && 'placeholder' in el) {
                (el as HTMLInputElement | HTMLTextAreaElement).placeholder = text;
            }
        });

        document.querySelectorAll<HTMLImageElement>('[data-src-es]').forEach(el => {
            const src = el.getAttribute(`data-src-${lang}`);
            if (src) el.src = src;
        });

        document.querySelectorAll<HTMLInputElement>('[data-es-value]').forEach(el => {
            const value = el.getAttribute(`data-${lang}-value`);
            if (value) el.value = value;
        });

        const label = document.querySelector('.lang-toggle__label');
        if (label) label.textContent = lang.toUpperCase();
    }

    function toggleLang(): void {
        const current = document.documentElement.getAttribute('lang') as Lang;
        const next: Lang = current === 'es' ? 'en' : 'es';
        storeLang(next);
        applyLang(next);
    }

    applyLang(getInitialLang());
    document.getElementById('lang-toggle')?.addEventListener('click', toggleLang);
})();
