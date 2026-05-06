'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useUser();

  // Don't show navbar on landing, auth, or onboarding pages
  if (['/', '/auth', '/onboarding', '/plan-config'].includes(pathname)) return null;

  const links = [
    { href: '/dashboard', label: 'Dashboard', emoji: '🏠' },
    { href: '/meal-plan', label: 'Meal Plan', emoji: '🍽️' },
    { href: '/leaderboard', label: 'Leaderboard', emoji: '🏆' },
    { href: '/notifications', label: 'Alerts', emoji: '🔔', badge: user.notifications?.filter(n => !n.read).length || 0 },
    { href: '/profile', label: 'Profile', emoji: '👤' },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        <Link href="/dashboard" className={styles.logo}>
          <span className={styles.logoIcon}>🥗</span>
          <span className={styles.logoText}>The Right Bites</span>
        </Link>

        <div className={styles.navLinks}>
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
            >
              <span className={styles.navEmoji}>{link.emoji}</span>
              <span className={styles.navLabel}>{link.label}</span>
              {link.badge > 0 && (
                <span className={styles.badge}>{link.badge}</span>
              )}
            </Link>
          ))}
        </div>

        <div className={styles.navRight}>
          <div className={styles.streak}>
            <span>🔥</span>
            <span>{user.streak} day streak</span>
          </div>
          <button className={`btn btn-ghost btn-sm ${styles.logoutBtn}`} onClick={() => { logout(); window.location.href = '/'; }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
