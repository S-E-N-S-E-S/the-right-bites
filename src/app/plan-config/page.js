'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import styles from './planconfig.module.css';

export default function PlanConfigPage() {
  const router = useRouter();
  const { user, updateUser, completeOnboarding } = useUser();

  const [planType, setPlanType] = useState(user.planType || 'routine');
  const [planCycle, setPlanCycle] = useState(user.planCycle || 'weekly');
  const [duration, setDuration] = useState(user.planDuration || 3);
  const [targetWeight, setTargetWeight] = useState(user.targetWeight || user.weight);
  const [mealsPerDay, setMealsPerDay] = useState(user.mealsPerDay || 3);
  const [dietPref, setDietPref] = useState(user.dietPreference || 'balanced');
  const [medicinal, setMedicinal] = useState(user.medicinalFood || false);
  const [generating, setGenerating] = useState(false);

  const isGoalBased = planType === 'goal';
  const weightDiff = Math.abs(targetWeight - user.weight);

  const handleGenerate = () => {
    setGenerating(true);
    updateUser({
      planType,
      planCycle,
      planDuration: duration,
      targetWeight: isGoalBased ? targetWeight : null,
      mealsPerDay,
      dietPreference: dietPref,
      medicinalFood: medicinal,
    });

    setTimeout(() => {
      completeOnboarding();
      router.push('/dashboard');
    }, 2000);
  };

  if (generating) {
    return (
      <div className={styles.generating}>
        <div className={styles.genAnimation}>
          <span className={styles.genFood}>🥗</span>
          <span className={styles.genFood}>🍛</span>
          <span className={styles.genFood}>🥑</span>
          <span className={styles.genFood}>🍣</span>
          <span className={styles.genFood}>🥘</span>
        </div>
        <h2>Creating Your Perfect Plan...</h2>
        <p>Analyzing your preferences and building a personalized meal plan just for you.</p>
        <div className={styles.genBar}>
          <div className={styles.genBarFill} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.planConfig}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => router.push('/onboarding')}>← Back to Profile</button>
        <h1>Configure Your Plan 📋</h1>
        <p>Final step! Tell us how you want your meal plan structured.</p>
      </div>

      {/* Plan Type */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Plan Type</h3>
        <div className={styles.toggleCards}>
          <button
            className={`${styles.toggleCard} ${planType === 'routine' ? styles.active : ''}`}
            onClick={() => setPlanType('routine')}
          >
            <span className={styles.tcEmoji}>🔄</span>
            <h4>Routine</h4>
            <p>A repeating meal cycle to follow indefinitely</p>
          </button>
          <button
            className={`${styles.toggleCard} ${planType === 'goal' ? styles.active : ''}`}
            onClick={() => setPlanType('goal')}
          >
            <span className={styles.tcEmoji}>🎯</span>
            <h4>Goal Based</h4>
            <p>A plan with a timeline to achieve a specific target</p>
          </button>
        </div>
      </section>

      {/* Cycle */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Meal Cycle</h3>
        <div className={styles.chipGroup}>
          {['weekly', '10-day'].map(c => (
            <button
              key={c}
              className={`${styles.chip} ${planCycle === c ? styles.chipActive : ''}`}
              onClick={() => setPlanCycle(c)}
            >
              {c === 'weekly' ? '📅 Weekly (7 days)' : '📆 10-Day Cycle'}
            </button>
          ))}
        </div>
      </section>

      {/* Goal-based options */}
      {isGoalBased && (
        <>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Timeline (months)</h3>
            <p className={styles.sectionHint}>Min 1 month, Max 8 months</p>
            <div className={styles.timelineSlider}>
              <input
                type="range"
                min="1"
                max="8"
                value={duration}
                onChange={e => setDuration(Number(e.target.value))}
                className={styles.slider}
              />
              <div className={styles.timelineMarks}>
                {[1,2,3,4,5,6,7,8].map(m => (
                  <span key={m} className={`${styles.mark} ${m <= duration ? styles.markActive : ''}`}>
                    {m}
                  </span>
                ))}
              </div>
              <div className={styles.durationDisplay}>
                <span className={styles.durationNum}>{duration}</span>
                <span className={styles.durationLabel}>{duration === 1 ? 'month' : 'months'}</span>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Target Weight</h3>
            <div className={styles.weightTarget}>
              <div className={styles.weightCurrent}>
                <span>Current</span>
                <strong>{user.weight} kg</strong>
              </div>
              <div className={styles.weightArrow}>
                {targetWeight > user.weight ? '📈' : targetWeight < user.weight ? '📉' : '➡️'}
              </div>
              <div className={styles.weightGoal}>
                <span>Target</span>
                <input
                  type="number"
                  min="30"
                  max="200"
                  value={targetWeight}
                  onChange={e => setTargetWeight(Number(e.target.value))}
                  className={styles.weightInput}
                />
                <span className={styles.weightUnit}>kg</span>
              </div>
            </div>
            {weightDiff > 0 && (
              <div className={styles.weightInfo}>
                {targetWeight < user.weight ? `Lose ${weightDiff} kg` : `Gain ${weightDiff} kg`} in {duration} months
                ({(weightDiff / duration).toFixed(1)} kg/month)
              </div>
            )}
          </section>
        </>
      )}

      {/* Meals per day */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Meals Per Day</h3>
        <div className={styles.chipGroup}>
          {[2, 3, 4, 5].map(n => (
            <button
              key={n}
              className={`${styles.chip} ${mealsPerDay === n ? styles.chipActive : ''}`}
              onClick={() => setMealsPerDay(n)}
            >
              {n === 2 ? '🍽️ 2 meals' : n === 3 ? '🍽️ 3 meals' : n === 4 ? '🍽️ 4 meals' : '🍽️ 5 meals (with snacks)'}
            </button>
          ))}
        </div>
      </section>

      {/* Diet preference */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Diet Preference</h3>
        <div className={styles.chipGroup}>
          {[
            { id: 'balanced', label: '⚖️ Balanced', desc: 'Mix of solid & liquid' },
            { id: 'solid', label: '🍛 Mostly Solid', desc: 'Regular meals' },
            { id: 'liquid', label: '🥤 More Liquid', desc: 'Smoothies, soups, juices' },
          ].map(d => (
            <button
              key={d.id}
              className={`${styles.chip} ${styles.chipWide} ${dietPref === d.id ? styles.chipActive : ''}`}
              onClick={() => setDietPref(d.id)}
            >
              <strong>{d.label}</strong>
              <span>{d.desc}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Medicinal */}
      <section className={styles.section}>
        <div className={styles.toggleRow}>
          <div>
            <h3 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Include Medicinal Foods? 🌿</h3>
            <p className={styles.sectionHint}>Turmeric milk, ginger tea, anti-inflammatory foods, etc.</p>
          </div>
          <button
            className={`${styles.toggleSwitch} ${medicinal ? styles.toggleOn : ''}`}
            onClick={() => setMedicinal(!medicinal)}
          >
            <div className={styles.toggleKnob} />
          </button>
        </div>
      </section>

      {/* Summary */}
      <section className={`${styles.section} ${styles.summarySection}`}>
        <h3 className={styles.sectionTitle}>Your Plan Summary</h3>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryItem}>
            <span>🎯 Type</span>
            <strong>{planType === 'routine' ? 'Routine' : 'Goal Based'}</strong>
          </div>
          <div className={styles.summaryItem}>
            <span>📅 Cycle</span>
            <strong>{planCycle === 'weekly' ? '7 days' : '10 days'}</strong>
          </div>
          <div className={styles.summaryItem}>
            <span>🍽️ Meals/Day</span>
            <strong>{mealsPerDay}</strong>
          </div>
          <div className={styles.summaryItem}>
            <span>⚖️ Diet</span>
            <strong>{dietPref}</strong>
          </div>
          {isGoalBased && (
            <>
              <div className={styles.summaryItem}>
                <span>⏱️ Duration</span>
                <strong>{duration} months</strong>
              </div>
              <div className={styles.summaryItem}>
                <span>🎯 Target</span>
                <strong>{targetWeight} kg</strong>
              </div>
            </>
          )}
          <div className={styles.summaryItem}>
            <span>🌿 Medicinal</span>
            <strong>{medicinal ? 'Yes' : 'No'}</strong>
          </div>
        </div>
      </section>

      <button className={`btn btn-primary btn-lg ${styles.generateBtn}`} onClick={handleGenerate}>
        Generate My Plan 🎉
      </button>
    </div>
  );
}
