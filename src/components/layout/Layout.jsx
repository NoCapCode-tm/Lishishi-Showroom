import { useState, useCallback } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { useBidirectionalScroll } from '../../animations/useScrollAnimation';
import { PageTransition } from '../../animations/PageTransition';
import { Header } from './Header';
import { NavigationDrawer } from './NavigationDrawer';
import { Footer } from './Footer';
import styles from './Layout.module.css';

export function Layout({ children }) {
  const { t, basePath, locale } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('menu');

  const scopeRef = useBidirectionalScroll([basePath, locale]);

  const handleOpenDrawer = useCallback((tab = 'menu') => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  return (
    <div ref={scopeRef} className={styles.shell}>
      <a href="#main-content" className="skipLink">
        {t('nav.skipToContent')}
      </a>

      <Header onOpenDrawer={handleOpenDrawer} isDrawerOpen={drawerOpen} />

      <NavigationDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        onClose={handleCloseDrawer}
      />

      <main id="main-content" className={styles.main} tabIndex={-1}>
        <PageTransition>{children}</PageTransition>
      </main>

      <Footer onOpenLanguage={() => handleOpenDrawer('language')} />
    </div>
  );
}
