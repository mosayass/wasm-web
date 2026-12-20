import { useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader.tsx';
import {
  ALQALAM_COPY,
  LANGUAGE_STORAGE_KEY,
  getInitialLanguage,
  type Language,
} from './i18n.ts';

export function AlqalamApp() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const t = ALQALAM_COPY[lang];
  const isRtl = lang === 'ar';
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = t.documentTitle;

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors in restricted environments.
    }
  }, [lang, isRtl, t.documentTitle]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="page">
      <SiteHeader
        brand={t.brand}
        nav={t.nav}
        lang={lang}
        activePage="alqalam"
        onToggleLanguage={toggleLanguage}
      />

      <main className="site-main">
        <section className="hero hero--compact" aria-labelledby="alqalam-hero-heading">
          <div className="container">
            <div className="hero__content">
              <div className="hero__eyebrow">
                <span className="status-label">{t.hero.status}</span>
              </div>
              <h1
                id="alqalam-hero-heading"
                className="hero__headline hero__headline--bilingual"
              >
                <span>{t.hero.titlePrimary}</span>
                <span
                  className="product-title__secondary"
                  lang={t.hero.titleSecondaryLang}
                  dir={t.hero.titleSecondaryLang === 'ar' ? 'rtl' : 'ltr'}
                >
                  {t.hero.titleSecondary}
                </span>
              </h1>
              <p className="hero__lead">{t.hero.lead}</p>
              <p className="hero__summary">{t.hero.summary}</p>
            </div>
          </div>
        </section>

        <div className="container">
          <hr className="hairline" />
        </div>

        <section
          id="highlights"
          className="editorial-section"
          aria-labelledby="highlights-heading"
        >
          <div className="container">
            <div className="editorial-grid">
              <div className="editorial-meta">
                <h2 id="highlights-heading" className="section-label">
                  {t.highlights.sectionLabel}
                </h2>
              </div>

              <div className="editorial-body">
                <ul className="editorial-list">
                  {t.highlights.items.map((item) => (
                    <li key={item.title} className="editorial-list__item">
                      <h3 className="editorial-list__title">{item.title}</h3>
                      <p className="editorial-list__body">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <hr className="hairline" />
        </div>

        <section
          id="download"
          className="editorial-section"
          aria-labelledby="download-heading"
        >
          <div className="container">
            <div className="editorial-grid">
              <div className="editorial-meta">
                <span className="section-label">{t.download.sectionLabel}</span>
                <span className="status-label">{t.download.comingSoon}</span>
              </div>

              <div className="editorial-body">
                <h2 id="download-heading" className="section-title">
                  {t.download.title}
                </h2>
                <p className="section-note">{t.download.note}</p>
                <div className="store-actions">
                  <button
                    type="button"
                    className="store-button"
                    disabled
                    aria-disabled="true"
                  >
                    <span className="store-button__name">
                      {t.download.googlePlay}
                    </span>
                    <span className="store-button__status">
                      {t.download.comingSoon}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="store-button"
                    disabled
                    aria-disabled="true"
                  >
                    <span className="store-button__name">
                      {t.download.appStore}
                    </span>
                    <span className="store-button__status">
                      {t.download.comingSoon}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <hr className="hairline" />
        </div>

        <section
          id="legal"
          className="editorial-section"
          aria-labelledby="legal-heading"
        >
          <div className="container">
            <div className="editorial-grid">
              <div className="editorial-meta">
                <span className="section-label">{t.legal.sectionLabel}</span>
              </div>

              <div className="editorial-body">
                <h2 id="legal-heading" className="section-title">
                  {t.legal.title}
                </h2>
                <p className="section-note">{t.legal.note}</p>
                <ul className="editorial-list">
                  {t.legal.links.map((item) => (
                    <li key={item.href} className="editorial-list__item">
                      <a href={item.href} className="legal-link">
                        <span className="legal-link__row">
                          <span className="legal-link__title">{item.label}</span>
                          <span className="legal-link__arrow" aria-hidden="true">
                            {isRtl ? '\u2190' : '\u2192'}
                          </span>
                        </span>
                        <span className="editorial-list__body">
                          {item.description}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__identity">
            <span className="site-footer__brand">{t.footer.brand}</span>
            <p className="site-footer__developer">
              {t.footer.developerLabel}: {t.footer.developerName}
            </p>
          </div>
          <div className="site-footer__meta">
            <a
              href={`mailto:${t.footer.email}`}
              className="site-footer__email"
            >
              {t.footer.email}
            </a>
            <p className="site-footer__copyright">
              {t.footer.copyright(currentYear)}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AlqalamApp;
