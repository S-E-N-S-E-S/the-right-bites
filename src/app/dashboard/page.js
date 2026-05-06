'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { weeklyMealPlan, getTodaysDish } from '@/data/meals';
import { exercises } from '@/data/exercises';
import { waterGoals, drinks } from '@/data/exercises';
import { getTodaysQuote } from '@/data/quotes';
import ProgressRing from '@/components/ProgressRing';
import styles from './dashboard.module.css';

const dayNames = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];

export default function DashboardPage() {
  const router = useRouter();
  const { user, addWaterGlass, toggleMealComplete } = useUser();
  const [mounted, setMounted] = useState(false);
  const [todayDish, setTodayDish] = useState(null);
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    setMounted(true);
    setTodayDish(getTodaysDish());
    setQuote(getTodaysQuote());
  }, []);

  if (!mounted) return null;

  const today = dayNames[new Date().getDay()];
  const todayPlan = weeklyMealPlan[today];
  const totalCalories = todayPlan?.meals.reduce((s, m) => s + m.calories, 0) || 0;
  const completedCount = todayPlan?.meals.filter(m => user.completedMeals.includes(m.id)).length || 0;
  const completedCalories = todayPlan?.meals.filter(m => user.completedMeals.includes(m.id)).reduce((s, m) => s + m.calories, 0) || 0;
  const adherence = todayPlan ? Math.round((completedCount / todayPlan.meals.length) * 100) : 0;
  const todayExercise = exercises[new Date().getDay() % exercises.length];
  const waterPct = Math.round((user.waterGlasses / waterGoals.glasses) * 100);

  return (
    <div className={styles.dashboard}>
      {/* Greeting */}
      <div className={styles.greeting}>
        <div>
          <h1>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user.username || 'Foodie'}! 👋</h1>
          <p>{quote?.text ? `"${quote.text}"` : 'Make today delicious!'}</p>
        </div>
        <div className={styles.streakBig}>
          <span className={styles.streakFire}>🔥</span>
          <div>
            <div className={styles.streakNum}>{user.streak}</div>
            <div className={styles.streakLabel}>Day Streak</div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <ProgressRing progress={adherence} size={90} strokeWidth={8} label="Today" />
          <div className={styles.statInfo}>
            <h4>Today&apos;s Adherence</h4>
            <p>{completedCount}/{todayPlan?.meals.length || 0} meals completed</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.calorieRing}>
            <div className={styles.calorieNum}>{completedCalories}</div>
            <div className={styles.calorieLabel}>of {totalCalories} cal</div>
          </div>
          <div className={styles.statInfo}>
            <h4>Calories Today</h4>
            <p>{totalCalories - completedCalories} cal remaining</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.waterDisplay}>
            <div className={styles.waterIcon}>💧</div>
            <div className={styles.waterNum}>{user.waterGlasses}/{waterGoals.glasses}</div>
          </div>
          <div className={styles.statInfo}>
            <h4>Water Intake</h4>
            <button className={`btn btn-sm btn-primary ${styles.waterBtn}`} onClick={addWaterGlass}>
              + Add Glass
            </button>
          </div>
        </div>
      </div>

      <div className={styles.mainGrid}>
        {/* Today's Meals */}
        <div className={styles.mealsSection}>
          <div className={styles.sectionHeader}>
            <h2>Today&apos;s Meals 🍽️</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => router.push('/meal-plan')}>View Full Plan →</button>
          </div>
          <div className={styles.mealTimeline}>
            {todayPlan?.meals.map((meal, i) => {
              const isComplete = user.completedMeals.includes(meal.id);
              return (
                <div key={meal.id} className={`${styles.mealItem} ${isComplete ? styles.mealDone : ''}`}>
                  <div className={styles.mealTime}>
                    <span className={styles.timeText}>{meal.time}</span>
                    <div className={`${styles.timeDot} ${isComplete ? styles.timeDotDone : ''}`} />
                    {i < todayPlan.meals.length - 1 && <div className={styles.timeLine} />}
                  </div>
                  <div className={styles.mealCard} onClick={() => toggleMealComplete(meal.id)}>
                    <div className={styles.mealImg}>
                      <img src={meal.image} alt={meal.name} loading="lazy" />
                    </div>
                    <div className={styles.mealInfo}>
                      <span className={styles.mealType}>{meal.type}</span>
                      <h4>{meal.emoji} {meal.name}</h4>
                      <p>{meal.description}</p>
                      <div className={styles.mealMeta}>
                        <span>🔥 {meal.calories} cal</span>
                        <span>⏱️ {meal.prepTime}</span>
                      </div>
                    </div>
                    <div className={`${styles.mealCheck} ${isComplete ? styles.mealChecked : ''}`}>
                      {isComplete ? '✓' : ''}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className={styles.sidebar}>
          {/* Dish of the Day */}
          {todayDish && (
            <div className={styles.sideCard}>
              <h3>🍳 Dish of the Day</h3>
              <div className={styles.dishMini}>
                <img src={todayDish.image} alt={todayDish.name} />
                <div>
                  <h4>{todayDish.emoji} {todayDish.name}</h4>
                  <p>{todayDish.cuisine} • {todayDish.calories} cal</p>
                </div>
              </div>
            </div>
          )}

          {/* Quick Exercise */}
          <div className={styles.sideCard}>
            <h3>🏋️ Today&apos;s Exercise</h3>
            <div className={styles.exerciseCard}>
              <span className={styles.exEmoji}>{todayExercise.emoji}</span>
              <h4>{todayExercise.name}</h4>
              <p>{todayExercise.description}</p>
              <div className={styles.exMeta}>
                <span>⏱️ {todayExercise.duration}</span>
                <span>🔥 {todayExercise.calories} cal</span>
              </div>
            </div>
          </div>

          {/* Water & Drinks */}
          <div className={styles.sideCard}>
            <h3>💧 Hydration</h3>
            <div className={styles.waterGrid}>
              {Array.from({ length: waterGoals.glasses }, (_, i) => (
                <div
                  key={i}
                  className={`${styles.waterGlass} ${i < user.waterGlasses ? styles.waterFilled : ''}`}
                  onClick={i === user.waterGlasses ? addWaterGlass : undefined}
                >
                  💧
                </div>
              ))}
            </div>
            <p className={styles.waterTip}>{waterGoals.tips[new Date().getDay() % waterGoals.tips.length]}</p>
            <div className={styles.drinkSuggestion}>
              <span>Try: {drinks[new Date().getHours() % drinks.length].emoji} {drinks[new Date().getHours() % drinks.length].name}</span>
            </div>
          </div>

          {/* Weekly Summary */}
          <div className={styles.sideCard}>
            <h3>📊 This Week</h3>
            <div className={styles.weekChart}>
              {user.weeklyLog.map((d, i) => (
                <div key={i} className={styles.barCol}>
                  <div className={styles.bar}>
                    <div
                      className={styles.barFill}
                      style={{
                        height: `${d.adherence}%`,
                        background: d.adherence >= 80 ? 'var(--color-primary)' : d.adherence >= 60 ? 'var(--color-warning)' : 'var(--color-error)',
                      }}
                    />
                  </div>
                  <span className={styles.barLabel}>{d.day}</span>
                </div>
              ))}
            </div>
            <div className={styles.weekAvg}>
              Avg: {Math.round(user.weeklyLog.reduce((s, d) => s + d.adherence, 0) / user.weeklyLog.length)}% adherence
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
