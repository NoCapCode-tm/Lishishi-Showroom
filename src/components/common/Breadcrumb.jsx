import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import styles from './Breadcrumb.module.css';

export function Breadcrumb({ items = [] }) {
  const { toLocalizedPath } = useI18n();

  if (!items.length) return null;

  return (
    <nav className={styles.nav} aria-label="Breadcrumb" data-gsap="reveal">
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className={styles.item}>
              {index > 0 && <span className={styles.sep} aria-hidden="true">/</span>}
              {isLast || !item.to ? (
                <span className={styles.current} aria-current={isLast ? 'page' : undefined}>
                  {item.name}
                </span>
              ) : (
                <Link to={toLocalizedPath(item.to)} className={styles.link}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
