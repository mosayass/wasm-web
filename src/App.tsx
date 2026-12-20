import { useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader.tsx';
import {
  COPY,
  LANGUAGE_STORAGE_KEY,
  getInitialLanguage,
  type Language,
} from './i18n.ts';

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const t = COPY[lang];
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
        activePage="home"
        onToggleLanguage={toggleLanguage}
      />

      <main className="site-main">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container">
            <div className="hero__content">
              <h1 id="hero-heading" className="hero__headline">
                {t.hero.headline}
              </h1>
              <p className="hero__intro">{t.hero.intro}</p>
              <a href="#alqalam" className="button-primary">
                {t.hero.cta}
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>
        </section>

        <div className="container">
          <hr className="hairline" />
        </div>

        <section
          id="alqalam"
          className="product-section"
          aria-labelledby="alqalam-heading"
        >
          <div className="container">
            <div className="product-grid">
              <div className="product-meta">
                <span className="section-label">{t.product.sectionLabel}</span>
                <span className="status-label">{t.product.status}</span>
              </div>

              <div className="product-body">
                <h2 id="alqalam-heading" className="product-title">
                  <span>{t.product.titlePrimary}</span>
                  <span
                    className="product-title__secondary"
                    lang={t.product.titleSecondaryLang}
                    dir={t.product.titleSecondaryLang === 'ar' ? 'rtl' : 'ltr'}
                  >
                    {t.product.titleSecondary}
                  </span>
                </h2>
                <p className="product-description">{t.product.description}</p>
                <a href="/alqalam" className="button-secondary">
                  {t.product.cta}
                  <span aria-hidden="true">{isRtl ? '\u2190' : '\u2192'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="container site-footer__inner">
          <span className="site-footer__brand">{t.footer.brand}</span>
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

export default App;
