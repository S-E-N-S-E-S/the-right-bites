'use client';
import { useState, useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import styles from './leaderboard.module.css';

export default function LeaderboardPage() {
  const { user } = useUser();
  const [tab, setTab] = useState('streak');
  const [showInvite, setShowInvite] = useState(false);
  const [inviteCode, setInviteCode] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const allPlayers = [
    { id: 0, name: user.username || 'You', avatar: '😎', streak: user.streak, score: 780, rank: 0, isUser: true, adherence: 85, meals: 32 },
    ...user.friends.map(f => ({ ...f, isUser: false, adherence: 60 + Math.floor(Math.random() * 35), meals: 20 + Math.floor(Math.random() * 20) })),
  ];

  const sorted = [...allPlayers].sort((a, b) => {
    if (tab === 'streak') return b.streak - a.streak;
    if (tab === 'score') return b.score - a.score;
    return b.adherence - a.adherence;
  }).map((p, i) => ({ ...p, rank: i + 1 }));

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className={styles.leaderboard}>
      <div className={styles.header}>
        <h1>Leaderboard 🏆</h1>
        <p>Compete with friends and stay motivated together!</p>
      </div>

      {/* Top 3 Podium */}
      <div className={styles.podium}>
        {sorted.slice(0, 3).map((p, i) => (
          <div key={p.id} className={`${styles.podiumItem} ${styles[`podium${i + 1}`]} ${p.isUser ? styles.isUser : ''}`}>
            <div className={styles.podiumAvatar}>
              <span>{p.avatar}</span>
              <span className={styles.podiumMedal}>{medals[i]}</span>
            </div>
            <h3>{p.isUser ? 'You' : p.name.split(' ')[0]}</h3>
            <div className={styles.podiumStat}>
              {tab === 'streak' && <span>🔥 {p.streak} days</span>}
              {tab === 'score' && <span>⭐ {p.score} pts</span>}
              {tab === 'consistency' && <span>📊 {p.adherence}%</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {[
          { id: 'streak', label: '🔥 Streak' },
          { id: 'score', label: '⭐ Score' },
          { id: 'consistency', label: '📊 Consistency' },
        ].map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${tab === t.id ? styles.tabActive : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Rankings Table */}
      <div className={styles.rankings}>
        {sorted.map((p, i) => (
          <div
            key={p.id}
            className={`${styles.rankRow} ${p.isUser ? styles.rankUser : ''}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className={styles.rankNum}>
              {p.rank <= 3 ? medals[p.rank - 1] : p.rank}
            </div>
            <div className={styles.rankAvatar}>{p.avatar}</div>
            <div className={styles.rankInfo}>
              <h4>{p.isUser ? `${p.name} (You)` : p.name}</h4>
              <div className={styles.rankMeta}>
                <span>🔥 {p.streak}d</span>
                <span>⭐ {p.score}</span>
                <span>🍽️ {p.meals} meals</span>
              </div>
            </div>
            <div className={styles.rankValue}>
              {tab === 'streak' && <span>{p.streak} <small>days</small></span>}
              {tab === 'score' && <span>{p.score} <small>pts</small></span>}
              {tab === 'consistency' && <span>{p.adherence}<small>%</small></span>}
            </div>
            <div className={styles.rankBar}>
              <div
                className={styles.rankBarFill}
                style={{
                  width: `${tab === 'streak' ? (p.streak / Math.max(...sorted.map(s => s.streak))) * 100
                    : tab === 'score' ? (p.score / Math.max(...sorted.map(s => s.score))) * 100
                    : p.adherence}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Invite Friends */}
      <div className={styles.inviteSection}>
        <div className={styles.inviteCard}>
          <h3>👋 Invite Friends</h3>
          <p>Challenge your friends to eat healthier together!</p>
          <div className={styles.inviteActions}>
            <button className="btn btn-primary" onClick={() => setShowInvite(true)}>
              Send Invite 📩
            </button>
            <button className="btn btn-outline" onClick={() => { setShowInvite(!showInvite); }}>
              Enter Code 🔑
            </button>
          </div>
          {showInvite && (
            <div className={styles.inviteForm}>
              <div className={styles.shareCode}>
                <span>Your invite code:</span>
                <strong>BITE-{(user.username || 'USER').toUpperCase().slice(0, 4)}-{Math.floor(Math.random() * 9000 + 1000)}</strong>
              </div>
              <div className={styles.codeInput}>
                <input
                  className="input-field"
                  placeholder="Enter friend's code..."
                  value={inviteCode}
                  onChange={e => setInviteCode(e.target.value)}
                />
                <button className="btn btn-primary btn-sm">Add</button>
              </div>
            </div>
          )}
        </div>

        {/* Achievements */}
        <div className={styles.achievements}>
          <h3>🏅 Your Badges</h3>
          <div className={styles.badgeGrid}>
            {[
              { emoji: '🌟', name: 'First Meal', desc: 'Completed your first meal', earned: true },
              { emoji: '🔥', name: '7-Day Streak', desc: '7 days in a row', earned: true },
              { emoji: '💧', name: 'Hydrated', desc: '8 glasses in a day', earned: false },
              { emoji: '🏋️', name: 'Active', desc: 'Completed 5 exercises', earned: false },
              { emoji: '🥗', name: 'Salad Lover', desc: 'Ate 10 salads', earned: true },
              { emoji: '👑', name: 'Champion', desc: 'Reached #1 on leaderboard', earned: false },
            ].map((b, i) => (
              <div key={i} className={`${styles.badge} ${!b.earned ? styles.badgeLocked : ''}`}>
                <span className={styles.badgeEmoji}>{b.emoji}</span>
                <h4>{b.name}</h4>
                <p>{b.desc}</p>
                {!b.earned && <div className={styles.lockOverlay}>🔒</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
