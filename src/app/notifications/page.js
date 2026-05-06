'use client';
import { useState, useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import styles from './notifications.module.css';

const typeConfig = {
  meal: { color: '#22c55e', icon: '🍽️' },
  streak: { color: '#f97316', icon: '🔥' },
  water: { color: '#3b82f6', icon: '💧' },
  calorie: { color: '#a855f7', icon: '📊' },
  motivation: { color: '#ec4899', icon: '💪' },
  summary: { color: '#06b6d4', icon: '📈' },
  cheat: { color: '#f59e0b', icon: '🏃' },
};

export default function NotificationsPage() {
  const { user, markNotificationRead } = useUser();
  const [filter, setFilter] = useState('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const filtered = filter === 'all'
    ? user.notifications
    : filter === 'unread'
      ? user.notifications.filter(n => !n.read)
      : user.notifications.filter(n => n.type === filter);

  const unreadCount = user.notifications.filter(n => !n.read).length;

  return (
    <div className={styles.notifications}>
      <div className={styles.header}>
        <div>
          <h1>Notifications 🔔</h1>
          <p>{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        {[
          { id: 'all', label: 'All' },
          { id: 'unread', label: `Unread (${unreadCount})` },
          { id: 'meal', label: '🍽️ Meals' },
          { id: 'streak', label: '🔥 Streaks' },
          { id: 'water', label: '💧 Water' },
          { id: 'calorie', label: '📊 Calories' },
          { id: 'motivation', label: '💪 Motivation' },
          { id: 'summary', label: '📈 Summary' },
        ].map(f => (
          <button
            key={f.id}
            className={`${styles.filterBtn} ${filter === f.id ? styles.filterActive : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className={styles.notifList}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>📭</span>
            <h3>No notifications</h3>
            <p>You&apos;re all caught up!</p>
          </div>
        ) : (
          filtered.map((notif, i) => {
            const config = typeConfig[notif.type] || typeConfig.meal;
            return (
              <div
                key={notif.id}
                className={`${styles.notifCard} ${!notif.read ? styles.unread : ''}`}
                onClick={() => markNotificationRead(notif.id)}
                style={{ animationDelay: `${i * 0.05}s`, '--notif-color': config.color }}
              >
                <div className={styles.notifIcon} style={{ background: `${config.color}15`, color: config.color }}>
                  {config.icon}
                </div>
                <div className={styles.notifContent}>
                  <h4>{notif.title}</h4>
                  <p>{notif.message}</p>
                  <span className={styles.notifTime}>{notif.time}</span>
                </div>
                {!notif.read && <div className={styles.unreadDot} style={{ background: config.color }} />}
              </div>
            );
          })
        )}
      </div>

      {/* Notification Settings Preview */}
      <div className={styles.settingsPreview}>
        <h3>⚙️ Notification Preferences</h3>
        <div className={styles.prefGrid}>
          {[
            { label: 'Meal Reminders', emoji: '🍽️', enabled: true },
            { label: 'Streak Alerts', emoji: '🔥', enabled: true },
            { label: 'Water Reminders', emoji: '💧', enabled: true },
            { label: 'Calorie Updates', emoji: '📊', enabled: false },
            { label: 'Motivational Messages', emoji: '💪', enabled: true },
            { label: 'Weekly Summary', emoji: '📈', enabled: true },
          ].map((pref, i) => (
            <div key={i} className={styles.prefItem}>
              <span>{pref.emoji} {pref.label}</span>
              <div className={`${styles.prefToggle} ${pref.enabled ? styles.prefOn : ''}`}>
                <div className={styles.prefKnob} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
