'use client';
import { useState, useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import { weeklyMealPlan } from '@/data/meals';
import { drinks, waterGoals } from '@/data/exercises';
import { cheatRecovery } from '@/data/exercises';
import styles from './mealplan.module.css';

const dayOrder = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
const dayLabels = { monday:'Mon', tuesday:'Tue', wednesday:'Wed', thursday:'Thu', friday:'Fri', saturday:'Sat', sunday:'Sun' };

export default function MealPlanPage() {
  const { user, toggleMealComplete, addWaterGlass } = useUser();
  const [selectedDay, setSelectedDay] = useState('');
  const [showCheatModal, setShowCheatModal] = useState(false);
  const [selectedCheat, setSelectedCheat] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const todayIdx = new Date().getDay();
    const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    setSelectedDay(days[todayIdx]);
  }, []);

  if (!mounted) return null;

  const currentPlan = weeklyMealPlan[selectedDay];
  const totalCal = currentPlan?.meals.reduce((s, m) => s + m.calories, 0) || 0;
  const totalProtein = currentPlan?.meals.reduce((s, m) => s + m.protein, 0) || 0;
  const totalCarbs = currentPlan?.meals.reduce((s, m) => s + m.carbs, 0) || 0;
  const totalFat = currentPlan?.meals.reduce((s, m) => s + m.fat, 0) || 0;

  return (
    <div className={styles.mealPlan}>
      <div className={styles.header}>
        <h1>Your Meal Plan 🍽️</h1>
        <p>Click on a meal to mark it as completed</p>
      </div>

      {/* Day Tabs */}
      <div className={styles.dayTabs}>
        {dayOrder.map(day => (
          <button
            key={day}
            className={`${styles.dayTab} ${selectedDay === day ? styles.dayActive : ''}`}
            onClick={() => setSelectedDay(day)}
          >
            <span className={styles.dayLabel}>{dayLabels[day]}</span>
            <span className={styles.dayFull}>{weeklyMealPlan[day]?.day}</span>
          </button>
        ))}
      </div>

      {/* Nutrition Summary */}
      <div className={styles.nutritionBar}>
        <div className={styles.nutriItem}>
          <span className={styles.nutriIcon}>🔥</span>
          <div>
            <strong>{totalCal}</strong>
            <span>Calories</span>
          </div>
        </div>
        <div className={styles.nutriItem}>
          <span className={styles.nutriIcon}>💪</span>
          <div>
            <strong>{totalProtein}g</strong>
            <span>Protein</span>
          </div>
        </div>
        <div className={styles.nutriItem}>
          <span className={styles.nutriIcon}>🌾</span>
          <div>
            <strong>{totalCarbs}g</strong>
            <span>Carbs</span>
          </div>
        </div>
        <div className={styles.nutriItem}>
          <span className={styles.nutriIcon}>🫒</span>
          <div>
            <strong>{totalFat}g</strong>
            <span>Fat</span>
          </div>
        </div>
      </div>

      {/* Meals Grid */}
      <div className={styles.mealsGrid}>
        {currentPlan?.meals.map((meal, i) => {
          const done = user.completedMeals.includes(meal.id);
          return (
            <div
              key={meal.id}
              className={`${styles.mealCard} ${done ? styles.done : ''}`}
              onClick={() => toggleMealComplete(meal.id)}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className={styles.mealImgWrap}>
                <img src={meal.image} alt={meal.name} loading="lazy" />
                <span className={styles.mealTypeTag}>{meal.type}</span>
                {done && <div className={styles.doneOverlay}>✓ Done</div>}
              </div>
              <div className={styles.mealBody}>
                <div className={styles.mealTimeRow}>
                  <span>⏰ {meal.time}</span>
                  <span>⏱️ {meal.prepTime}</span>
                </div>
                <h3>{meal.emoji} {meal.name}</h3>
                <p>{meal.description}</p>
                <div className={styles.mealNutri}>
                  <span>🔥 {meal.calories} cal</span>
                  <span>💪 {meal.protein}g</span>
                  <span>🌾 {meal.carbs}g</span>
                  <span>🫒 {meal.fat}g</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Water Tracking Section */}
      <div className={styles.waterSection}>
        <div className={styles.waterCard}>
          <h2>💧 Water & Hydration</h2>
          <div className={styles.waterVisual}>
            <div className={styles.waterBottle}>
              <div className={styles.waterLevel} style={{ height: `${Math.min((user.waterGlasses / waterGoals.glasses) * 100, 100)}%` }} />
            </div>
            <div className={styles.waterInfo}>
              <div className={styles.waterCount}>
                <span className={styles.waterBig}>{user.waterGlasses}</span>
                <span className={styles.waterOf}>/ {waterGoals.glasses} glasses</span>
              </div>
              <div className={styles.waterMl}>{user.waterGlasses * waterGoals.mlPerGlass} / {waterGoals.totalMl} ml</div>
              <button className="btn btn-primary" onClick={addWaterGlass}>
                + Drink a Glass 💧
              </button>
            </div>
          </div>
          <h3 className={styles.drinkTitle}>Recommended Drinks</h3>
          <div className={styles.drinkGrid}>
            {drinks.map(d => (
              <div key={d.id} className={styles.drinkCard}>
                <span className={styles.drinkEmoji}>{d.emoji}</span>
                <h4>{d.name}</h4>
                <p>{d.benefit}</p>
                <span className={styles.drinkCal}>{d.calories} cal</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cheat Day Section */}
      <div className={styles.cheatSection}>
        <h2>🍩 Cheat Day Recovery</h2>
        <p>Had something off-plan? Pick what you ate and we&apos;ll suggest how to balance it out!</p>
        <div className={styles.cheatGrid}>
          {cheatRecovery.map((item, i) => (
            <button
              key={i}
              className={styles.cheatItem}
              onClick={() => { setSelectedCheat(item); setShowCheatModal(true); }}
            >
              <span className={styles.cheatEmoji}>{item.emoji}</span>
              <span className={styles.cheatName}>{item.food}</span>
              <span className={styles.cheatCal}>{item.calories} cal</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cheat Recovery Modal */}
      {showCheatModal && selectedCheat && (
        <div className={styles.modalOverlay} onClick={() => setShowCheatModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowCheatModal(false)}>×</button>
            <div className={styles.modalHeader}>
              <span className={styles.modalEmoji}>{selectedCheat.emoji}</span>
              <h3>Had a {selectedCheat.food}?</h3>
              <p>{selectedCheat.calories} calories • No worries, here&apos;s how to recover:</p>
            </div>
            <div className={styles.recoveryList}>
              {selectedCheat.recoveries.map((r, i) => (
                <div key={i} className={styles.recoveryItem}>
                  <span className={styles.recoveryEmoji}>{r.emoji}</span>
                  <div>
                    <strong>{r.activity}</strong>
                    {r.duration && <span className={styles.recoveryDur}>{r.duration}</span>}
                  </div>
                </div>
              ))}
            </div>
            <p className={styles.recoveryNote}>💡 Remember: one cheat meal won&apos;t ruin your progress. Stay consistent!</p>
          </div>
        </div>
      )}
    </div>
  );
}
