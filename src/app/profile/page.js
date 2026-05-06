'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { goals, dietTypes } from '@/data/cuisines';
import styles from './profile.module.css';

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateUser, resetDemo } = useUser();
  const [newWeight, setNewWeight] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const goalInfo = goals.find(g => g.id === user.goal) || goals[0];
  const dietInfo = dietTypes.find(d => d.id === user.dietType) || dietTypes[0];
  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);

  const addWeightEntry = () => {
    const w = parseFloat(newWeight);
    if (!w || w < 20 || w > 300) return;
    const today = new Date().toISOString().split('T')[0];
    const newHistory = [...(user.weightHistory || []), { date: today, weight: w }];
    updateUser({ weight: w, weightHistory: newHistory });
    setNewWeight('');
  };

  const weightChange = user.weightHistory && user.weightHistory.length >= 2
    ? (user.weightHistory[user.weightHistory.length - 1].weight - user.weightHistory[0].weight).toFixed(1)
    : 0;

  const maxW = Math.max(...(user.weightHistory || []).map(h => h.weight), 1);
  const minW = Math.min(...(user.weightHistory || []).map(h => h.weight), 0);
  const range = maxW - minW || 1;

  return (
    <div className={styles.profile}>
      <div className={styles.header}>
        <h1>Your Profile 👤</h1>
      </div>

      <div className={styles.grid}>
        {/* Profile Card */}
        <div className={styles.profileCard}>
          <div className={styles.avatar}>
            <span>{user.username ? user.username.charAt(0).toUpperCase() : '?'}</span>
          </div>
          <h2>{user.username || 'Foodie'}</h2>
          <div className={styles.profileBadges}>
            <span className={styles.profileBadge} style={{ background: `${goalInfo.color}15`, color: goalInfo.color }}>
              {goalInfo.emoji} {goalInfo.name}
            </span>
            <span className={styles.profileBadge} style={{ background: `${dietInfo.color}15`, color: dietInfo.color }}>
              {dietInfo.emoji} {dietInfo.name}
            </span>
          </div>
          <div className={styles.profileStats}>
            <div className={styles.pStat}>
              <div className={styles.pStatNum}>🔥 {user.streak}</div>
              <div className={styles.pStatLabel}>Day Streak</div>
            </div>
            <div className={styles.pStat}>
              <div className={styles.pStatNum}>⭐ 780</div>
              <div className={styles.pStatLabel}>Points</div>
            </div>
            <div className={styles.pStat}>
              <div className={styles.pStatNum}>📅 {user.planDuration || 3}m</div>
              <div className={styles.pStatLabel}>Plan</div>
            </div>
          </div>
        </div>

        {/* Body Metrics */}
        <div className={styles.metricsCard}>
          <h3>📏 Body Metrics</h3>
          <div className={styles.metricsRow}>
            <div className={styles.metric}>
              <span className={styles.metricLabel}>Weight</span>
              <span className={styles.metricValue}>{user.weight} kg</span>
            </div>
            <div className={styles.metric}>
              <span className={styles.metricLabel}>Height</span>
              <span className={styles.metricValue}>{user.height} cm</span>
            </div>
            <div className={styles.metric}>
              <span className={styles.metricLabel}>BMI</span>
              <span className={styles.metricValue}>{bmi}</span>
            </div>
            {user.targetWeight && (
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Target</span>
                <span className={styles.metricValue}>{user.targetWeight} kg</span>
              </div>
            )}
          </div>
        </div>

        {/* Weight Timeline */}
        <div className={styles.timelineCard}>
          <div className={styles.timelineHeader}>
            <h3>📈 Weight Timeline</h3>
            <span className={styles.weightChange} style={{ color: weightChange < 0 ? 'var(--color-success)' : weightChange > 0 ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>
              {weightChange > 0 ? '+' : ''}{weightChange} kg
            </span>
          </div>

          {/* Weight Chart */}
          <div className={styles.chart}>
            <div className={styles.chartArea}>
              {(user.weightHistory || []).map((entry, i, arr) => {
                const x = (i / Math.max(arr.length - 1, 1)) * 100;
                const y = 100 - ((entry.weight - minW) / range) * 80 - 10;
                return (
                  <div
                    key={i}
                    className={styles.chartDot}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    title={`${entry.date}: ${entry.weight} kg`}
                  >
                    <div className={styles.chartTooltip}>{entry.weight} kg</div>
                  </div>
                );
              })}
              {/* Line connecting dots */}
              <svg className={styles.chartSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="0.5"
                  points={
                    (user.weightHistory || []).map((entry, i, arr) => {
                      const x = (i / Math.max(arr.length - 1, 1)) * 100;
                      const y = 100 - ((entry.weight - minW) / range) * 80 - 10;
                      return `${x},${y}`;
                    }).join(' ')
                  }
                />
                <polyline
                  fill="url(#gradient)"
                  stroke="none"
                  points={
                    (user.weightHistory || []).map((entry, i, arr) => {
                      const x = (i / Math.max(arr.length - 1, 1)) * 100;
                      const y = 100 - ((entry.weight - minW) / range) * 80 - 10;
                      return `${x},${y}`;
                    }).join(' ') + ` 100,100 0,100`
                  }
                />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className={styles.chartLabels}>
              {(user.weightHistory || []).map((entry, i) => (
                <span key={i}>{entry.date.slice(5)}</span>
              ))}
            </div>
          </div>

          {/* Add weight entry */}
          <div className={styles.addWeight}>
            <input
              type="number"
              className="input-field"
              placeholder="Today's weight (kg)"
              value={newWeight}
              onChange={e => setNewWeight(e.target.value)}
              min="20"
              max="300"
              step="0.1"
            />
            <button className="btn btn-primary" onClick={addWeightEntry}>
              Log Weight 📝
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className={styles.prefsCard}>
          <h3>⚙️ Your Preferences</h3>
          <div className={styles.prefsList}>
            <div className={styles.prefItem}>
              <span className={styles.prefLabel}>Goal</span>
              <span className={styles.prefValue}>{goalInfo.emoji} {goalInfo.name}</span>
            </div>
            <div className={styles.prefItem}>
              <span className={styles.prefLabel}>Diet</span>
              <span className={styles.prefValue}>{dietInfo.emoji} {dietInfo.name}</span>
            </div>
            <div className={styles.prefItem}>
              <span className={styles.prefLabel}>Meals/Day</span>
              <span className={styles.prefValue}>🍽️ {user.mealsPerDay || 3}</span>
            </div>
            <div className={styles.prefItem}>
              <span className={styles.prefLabel}>Plan Type</span>
              <span className={styles.prefValue}>{user.planType === 'goal' ? '🎯 Goal Based' : '🔄 Routine'}</span>
            </div>
            <div className={styles.prefItem}>
              <span className={styles.prefLabel}>Diet Style</span>
              <span className={styles.prefValue}>⚖️ {user.dietPreference || 'Balanced'}</span>
            </div>
            <div className={styles.prefItem}>
              <span className={styles.prefLabel}>Medicinal</span>
              <span className={styles.prefValue}>{user.medicinalFood ? '🌿 Yes' : '❌ No'}</span>
            </div>
          </div>
          <div className={styles.prefsActions}>
            <button className="btn btn-outline" onClick={() => router.push('/onboarding')}>
              Edit Preferences ✏️
            </button>
            <button className="btn btn-outline" onClick={() => router.push('/plan-config')}>
              Change Plan 📋
            </button>
          </div>
        </div>

        {/* Cuisines */}
        <div className={styles.cuisineCard}>
          <h3>🍽️ Your Cuisines</h3>
          <div className={styles.cuisineTags}>
            {(user.cuisines || []).length > 0
              ? user.cuisines.map(c => (
                <span key={c} className={styles.cuisineTag}>{c}</span>
              ))
              : <span className={styles.noneText}>No cuisines selected</span>
            }
          </div>
          <h4 style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>Favorites</h4>
          <div className={styles.cuisineTags}>
            {(user.favorites || []).length > 0
              ? user.favorites.map((f, i) => (
                <span key={i} className={styles.favTag}>{f}</span>
              ))
              : <span className={styles.noneText}>No favorites added</span>
            }
          </div>
        </div>

        {/* Reset / Demo */}
        <div className={styles.dangerZone}>
          <h3>⚠️ Reset</h3>
          <p>Reset all data and start fresh. This is for demo purposes.</p>
          {!showReset ? (
            <button className="btn btn-outline" style={{ borderColor: 'var(--color-error)', color: 'var(--color-error)' }} onClick={() => setShowReset(true)}>
              Reset All Data
            </button>
          ) : (
            <div className={styles.resetConfirm}>
              <p>Are you sure? This will clear all your data.</p>
              <div className={styles.resetBtns}>
                <button className="btn btn-ghost" onClick={() => setShowReset(false)}>Cancel</button>
                <button className="btn" style={{ background: 'var(--color-error)', color: 'white' }} onClick={() => { resetDemo(); router.push('/'); }}>
                  Yes, Reset Everything
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
