import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader } from '../../components/admin/AdminShell';
import { AdminActivityDrawer } from '../../components/admin/AdminOverlays';
import styles from './AdminOverviewPage.module.css';

function formatLiveHeaderDate() {
  const now = new Date();
  return now
    .toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })
    .toUpperCase();
}

function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning.';
  if (hr < 18) return 'Good afternoon.';
  return 'Good evening.';
}

export function AdminOverviewPage() {
  const { kpis, newsletters, activity } = useAdmin();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const datePill = useMemo(() => formatLiveHeaderDate(), []);
  const greeting = useMemo(() => getGreeting(), []);
  const latestNewsletterDate = newsletters[0]?.publishDate || 'No editions yet';

  const cards = [
    {
      index: '01',
      label: 'Active Brands',
      value: String(kpis.activeBrands).padStart(2, '0'),
      meta: `${kpis.totalBrands} total portfolio houses`,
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
      meta: 'Editorial reports & guides',
      to: '/admin/newsletters',
      inverted: false
    },
    {
      index: '04',
      label: 'Newsletter Articles',
      value: String(kpis.newsletterArticles).padStart(2, '0'),
      meta: `${kpis.draftNewsletters} draft · ${latestNewsletterDate}`,
      to: '/admin/newsletters',
      inverted: false
    },
    {
      index: '05',
      label: 'New Inquiries',
      value: String(kpis.newInquiries).padStart(2, '0'),
      meta: kpis.newInquiries > 0 ? 'Needs review' : 'All caught up',
      to: '/admin/inquiries?status=New',
      inverted: true
    },
    {
      index: '06',
      label: 'Total Submissions',
      value: String(kpis.totalSubmissions).padStart(2, '0'),
      meta: `${kpis.converted} converted partners`,
      to: '/admin/inquiries',
      inverted: false
    }
  ];

  return (
    <AdminShell breadcrumbs={[{ label: 'Overview', to: '/admin/overview' }]}>
      <SeoHead title="Overview | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill={datePill}
        title={greeting}
        subtitle="Live operational overview across Lishishi Showroom."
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
          {activity.length > 0 && (
            <button
              type="button"
              className={styles.viewAllBtn}
              onClick={() => setDrawerOpen(true)}
            >
              View all
            </button>
          )}
        </div>

        {activity.length > 0 ? (
          <ul className={styles.activityList}>
            {activity.slice(0, 6).map((item) => (
              <li key={item.id} className={styles.activityRow}>
                <Link to={item.to || '/admin/overview'} className={styles.activityLink}>
                  <div className={styles.activityCopy}>
                    <p className={styles.activityTitle}>{item.title}</p>
                    <p className={styles.activityDetail}>{item.detail}</p>
                  </div>
                  <span className={styles.activityTime}>{item.time}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.emptyActivity}>No recent studio changes recorded yet.</p>
        )}
      </section>

      <AdminActivityDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activity={activity}
      />
    </AdminShell>
  );
}
