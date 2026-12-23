import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader } from '../../components/admin/AdminShell';
import { AdminActivityDrawer } from '../../components/admin/AdminOverlays';
import styles from './AdminOverviewPage.module.css';

export function AdminOverviewPage() {
  const { kpis, activity } = useAdmin();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const cards = [
    {
      index: '01',
      label: 'Active Brands',
      value: String(kpis.activeBrands).padStart(2, '0'),
      meta: '+1 this month',
      to: '/admin/brands',
      inverted: false
    },
    {
      index: '02',
      label: 'Active Markets',
      value: String(kpis.activeMarkets).padStart(2, '0'),
      meta: 'APAC coverage',
      to: '/admin/markets',
      inverted: false
    },
    {
      index: '03',
      label: 'Published Insights',
      value: String(kpis.publishedInsights).padStart(2, '0'),
      meta: `${kpis.scheduledInsights} scheduled`,
      to: '/admin/newsletters',
      inverted: false
    },
    {
      index: '04',
      label: 'Newsletter Articles',
      value: String(kpis.newsletterArticles).padStart(2, '0'),
      meta: 'Latest · 12 Jun',
      to: '/admin/newsletters',
      inverted: false
    },
    {
      index: '05',
      label: 'New Inquiries',
      value: String(kpis.newInquiries).padStart(2, '0'),
      meta: 'Needs review',
      to: '/admin/inquiries?status=New',
      inverted: true
    },
    {
      index: '06',
      label: 'Total Submissions',
      value: String(kpis.totalSubmissions),
      meta: '+18 this month',
      to: '/admin/inquiries',
      inverted: false
    }
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Overview', to: '/admin/overview' }]}>
      <SeoHead title="Overview | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="TUESDAY, 24 JUNE"
        title="Good morning."
        subtitle="Here is what is happening across Lishishi today."
      />

      <section aria-label="Workspace metrics" className={styles.kpiGrid}>
        {cards.map((card) => (
          <Link
            key={card.index}
            to={card.to}
            className={`${styles.kpiCard} ${card.inverted ? styles.kpiCardDark : ''}`}
          >
            <div className={styles.kpiTop}>
              <span className={styles.kpiLabel}>{card.label}</span>
              <span className={`${styles.kpiIndexBadge} ${card.inverted ? styles.kpiIndexDark : ''}`}>
                {card.index}
              </span>
            </div>
            <p className={styles.kpiValue}>{card.value}</p>
            <p className={styles.kpiMeta}>{card.meta}</p>
          </Link>
        ))}
      </section>

      <section aria-label="Recent workspace activity" className={styles.activityCard}>
        <div className={styles.activityHeader}>
          <h2 className={styles.activityHeading}>Recent activity</h2>
          <button
            type="button"
            className={styles.viewAllBtn}
            onClick={() => setDrawerOpen(true)}
          >
            View all
          </button>
        </div>

        <ul className={styles.activityList}>
          {activity.slice(0, 5).map((item) => (
            <li key={item.id} className={styles.activityRow}>
              <Link to={item.to} className={styles.activityLink}>
                <div className={styles.activityCopy}>
                  <p className={styles.activityTitle}>{item.title}</p>
                  <p className={styles.activityDetail}>{item.detail}</p>
                </div>
                <span className={styles.activityTime}>{item.time}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AdminActivityDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activity={activity}
      />
    </AdminShell>
  );
}
