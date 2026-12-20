import type { Language, NavCopy } from '../i18n.ts';

interface SiteHeaderProps {
  brand: string;
  nav: NavCopy;
  lang: Language;
  activePage: 'home' | 'alqalam';
  onToggleLanguage: () => void;
}

export function SiteHeader({
  brand,
  nav,
  lang,
  activePage,
  onToggleLanguage,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href="/"
          className="wordmark"
          aria-current={activePage === 'home' ? 'page' : undefined}
        >
          {brand}
        </a>
        <nav className="site-nav" aria-label={nav.ariaLabel}>
          <a
            href="/alqalam"
            className="site-nav__link"
            aria-current={activePage === 'alqalam' ? 'page' : undefined}
          >
            {nav.alqalam}
          </a>
          <a href="/alqalam/support" className="site-nav__link">
            {nav.support}
          </a>
          <button
            type="button"
            className="lang-toggle"
            onClick={onToggleLanguage}
            aria-label={nav.toggleAriaLabel}
            lang={lang === 'en' ? 'ar' : 'en'}
          >
            {nav.toggleLabel}
          </button>
        </nav>
      </div>
    </header>
  );
}
