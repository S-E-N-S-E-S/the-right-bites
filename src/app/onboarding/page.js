'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { cuisines, dislikes, dietTypes, goals, favoriteDishSuggestions, eatingHabits } from '@/data/cuisines';
import styles from './onboarding.module.css';

const TOTAL_STEPS = 7;

export default function OnboardingPage() {
  const router = useRouter();
  const { user, updateUser } = useUser();
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState(user.goal || null);
  const [selectedCuisines, setSelectedCuisines] = useState(user.cuisines || []);
  const [selectedFavorites, setSelectedFavorites] = useState(user.favorites || []);
  const [favInput, setFavInput] = useState('');
  const [selectedDislikes, setSelectedDislikes] = useState(user.dislikes || []);
  const [selectedDiet, setSelectedDiet] = useState(user.dietType || null);
  const [weight, setWeight] = useState(user.weight || 70);
  const [height, setHeight] = useState(user.height || 170);
  const [selectedHabits, setSelectedHabits] = useState(user.eatingHabits || []);

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  const bmiCategory = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
  const bmiColor = bmi < 18.5 ? '#3b82f6' : bmi < 25 ? '#22c55e' : bmi < 30 ? '#f59e0b' : '#ef4444';

  const toggleItem = (arr, setArr, item) => {
    setArr(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const addFavorite = (dish) => {
    if (dish && !selectedFavorites.includes(dish)) {
      setSelectedFavorites(prev => [...prev, dish]);
    }
    setFavInput('');
  };

  const removeFavorite = (dish) => {
    setSelectedFavorites(prev => prev.filter(d => d !== dish));
  };

  const canProceed = () => {
    switch (step) {
      case 1: return selectedGoal !== null;
      case 2: return selectedCuisines.length > 0;
      case 3: return true;
      case 4: return true;
      case 5: return selectedDiet !== null;
      case 6: return weight > 0 && height > 0;
      case 7: return true;
      default: return true;
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      updateUser({
        goal: selectedGoal,
        cuisines: selectedCuisines,
        favorites: selectedFavorites,
        dislikes: selectedDislikes,
        dietType: selectedDiet,
        weight,
        height,
        eatingHabits: selectedHabits,
        onboardingStep: TOTAL_STEPS,
      });
      router.push('/plan-config');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>What do you want to achieve? 🎯</h2>
            <p className={styles.stepDesc}>Choose your primary goal — we&apos;ll tailor everything to help you get there.</p>
            <div className={styles.goalGrid}>
              {goals.map(g => (
                <button
                  key={g.id}
                  className={`${styles.goalCard} ${selectedGoal === g.id ? styles.selected : ''}`}
                  onClick={() => setSelectedGoal(g.id)}
                  style={{ '--card-color': g.color }}
                >
                  <span className={styles.goalIcon}>{g.icon}</span>
                  <span className={styles.goalEmoji}>{g.emoji}</span>
                  <h3>{g.name}</h3>
                  <p>{g.description}</p>
                  {selectedGoal === g.id && <span className={styles.checkmark}>✓</span>}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>What cuisines do you love? 🍽️</h2>
            <p className={styles.stepDesc}>Pick all that make your taste buds happy. We&apos;ll include dishes from these in your plan.</p>
            <div className={styles.cuisineGrid}>
              {cuisines.map(c => (
                <button
                  key={c.id}
                  className={`${styles.cuisineCard} ${selectedCuisines.includes(c.id) ? styles.selected : ''}`}
                  onClick={() => toggleItem(selectedCuisines, setSelectedCuisines, c.id)}
                >
                  <div className={styles.cuisineImg}>
                    <img src={c.image} alt={c.name} loading="lazy" />
                    {selectedCuisines.includes(c.id) && (
                      <div className={styles.cuisineCheck}>✓</div>
                    )}
                  </div>
                  <div className={styles.cuisineInfo}>
                    <span className={styles.cuisineEmoji}>{c.emoji}</span>
                    <h4>{c.name}</h4>
                    <p>{c.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Your favorite dishes? 😋</h2>
            <p className={styles.stepDesc}>Tell us what you love eating — type or pick from suggestions below.</p>
            <div className={styles.favInputWrap}>
              <input
                className="input-field"
                type="text"
                placeholder="Type a dish name and press Enter..."
                value={favInput}
                onChange={e => setFavInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addFavorite(favInput.trim()); }}}
              />
              <button className="btn btn-primary" onClick={() => addFavorite(favInput.trim())}>Add</button>
            </div>
            {selectedFavorites.length > 0 && (
              <div className={styles.favTags}>
                {selectedFavorites.map((f, i) => (
                  <span key={i} className={styles.favTag}>
                    {f}
                    <button onClick={() => removeFavorite(f)}>×</button>
                  </span>
                ))}
              </div>
            )}
            <div className={styles.suggestionLabel}>Quick picks:</div>
            <div className={styles.suggestionGrid}>
              {favoriteDishSuggestions.filter(d => !selectedFavorites.includes(d)).map((dish, i) => (
                <button key={i} className={styles.suggestionChip} onClick={() => addFavorite(dish)}>
                  + {dish}
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Anything you don&apos;t like? 🙅</h2>
            <p className={styles.stepDesc}>We&apos;ll avoid these in your meal plans. Skip if you eat everything!</p>
            <div className={styles.dislikeGrid}>
              {dislikes.map(d => (
                <button
                  key={d.id}
                  className={`${styles.dislikeCard} ${selectedDislikes.includes(d.id) ? styles.selected : ''}`}
                  onClick={() => toggleItem(selectedDislikes, setSelectedDislikes, d.id)}
                >
                  <span className={styles.dislikeEmoji}>{d.emoji}</span>
                  <span>{d.name}</span>
                  {selectedDislikes.includes(d.id) && <span className={styles.miniCheck}>✓</span>}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Your diet preference? 🌱</h2>
            <p className={styles.stepDesc}>This helps us filter recipes to match your lifestyle.</p>
            <div className={styles.dietGrid}>
              {dietTypes.map(d => (
                <button
                  key={d.id}
                  className={`${styles.dietCard} ${selectedDiet === d.id ? styles.selected : ''}`}
                  onClick={() => setSelectedDiet(d.id)}
                  style={{ '--card-color': d.color }}
                >
                  <span className={styles.dietEmoji}>{d.emoji}</span>
                  <h3>{d.name}</h3>
                  <p>{d.description}</p>
                  {selectedDiet === d.id && <span className={styles.checkmark}>✓</span>}
                </button>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Body stats 📏</h2>
            <p className={styles.stepDesc}>We use these to calculate portions and calorie needs.</p>
            <div className={styles.statsGrid}>
              <div className={styles.statInput}>
                <label className="input-label">Weight (kg)</label>
                <div className={styles.sliderWrap}>
                  <input
                    type="range"
                    min="30"
                    max="200"
                    value={weight}
                    onChange={e => setWeight(Number(e.target.value))}
                    className={styles.slider}
                  />
                  <div className={styles.sliderValue}>{weight} kg</div>
                </div>
              </div>
              <div className={styles.statInput}>
                <label className="input-label">Height (cm)</label>
                <div className={styles.sliderWrap}>
                  <input
                    type="range"
                    min="100"
                    max="220"
                    value={height}
                    onChange={e => setHeight(Number(e.target.value))}
                    className={styles.slider}
                  />
                  <div className={styles.sliderValue}>{height} cm</div>
                </div>
              </div>
            </div>
            <div className={styles.bmiCard} style={{ borderColor: bmiColor }}>
              <div className={styles.bmiLabel}>Your BMI</div>
              <div className={styles.bmiValue} style={{ color: bmiColor }}>{bmi}</div>
              <div className={styles.bmiCategory} style={{ color: bmiColor }}>{bmiCategory}</div>
              <div className={styles.bmiBar}>
                <div className={styles.bmiBarFill} style={{ width: `${Math.min((bmi / 40) * 100, 100)}%`, background: bmiColor }} />
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Your eating habits 🍿</h2>
            <p className={styles.stepDesc}>Be honest — no judgment! This helps us build a realistic plan.</p>
            <div className={styles.habitGrid}>
              {eatingHabits.map(h => (
                <button
                  key={h.id}
                  className={`${styles.habitCard} ${selectedHabits.includes(h.id) ? styles.selected : ''}`}
                  onClick={() => toggleItem(selectedHabits, setSelectedHabits, h.id)}
                >
                  <span className={styles.habitEmoji}>{h.emoji}</span>
                  <span>{h.label}</span>
                  {selectedHabits.includes(h.id) && <span className={styles.miniCheck}>✓</span>}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.onboarding}>
      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        <div className={styles.progressHeader}>
          <button className={styles.backLink} onClick={() => step > 1 ? handleBack() : router.push('/auth')}>
            ← Back
          </button>
          <span className={styles.stepLabel}>Step {step} of {TOTAL_STEPS}</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>
        <div className={styles.progressDots}>
          {Array.from({ length: TOTAL_STEPS }, (_, i) => (
            <div
              key={i}
              className={`${styles.dot} ${i + 1 <= step ? styles.dotActive : ''} ${i + 1 === step ? styles.dotCurrent : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className={styles.stepContainer} key={step}>
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className={styles.navButtons}>
        {step > 1 && (
          <button className="btn btn-outline btn-lg" onClick={handleBack}>
            ← Previous
          </button>
        )}
        <div style={{ flex: 1 }} />
        <button
          className="btn btn-primary btn-lg"
          onClick={handleNext}
          disabled={!canProceed()}
        >
          {step === TOTAL_STEPS ? 'Build My Plan 🎉' : 'Continue →'}
        </button>
      </div>
    </div>
  );
}
