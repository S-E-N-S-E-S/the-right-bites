'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getTodaysQuote } from '@/data/quotes';
import { getTodaysDish } from '@/data/meals';
import { useUser } from '@/context/UserContext';
import styles from './landing.module.css';

export default function LandingPage() {
  const router = useRouter();
  const { user } = useUser();
  const [quote, setQuote] = useState(null);
  const [dish, setDish] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setQuote(getTodaysQuote());
    setDish(getTodaysDish());
    setMounted(true);
    if (user.isLoggedIn && user.onboardingComplete) {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (!mounted) return null;

  return (
    <div className={styles.landing}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>🌿</span> Your journey to healthier eating starts here
          </div>
          <h1 className={styles.heroTitle}>
            <span>The</span>
            <span className={styles.heroGradient}>Right Bites</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Smart meal planning, personalized nutrition, and fun food discovery — all in one place. Build habits that stick.
          </p>
          <div className={styles.heroCta}>
            <button className="btn btn-primary btn-lg" onClick={() => router.push('/auth')}>
              Start Your Journey 🚀
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => router.push('/auth')}>
              I Already Have an Account
            </button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>10K+</span>
              <span className={styles.statLabel}>Healthy Recipes</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Cuisines</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>98%</span>
              <span className={styles.statLabel}>User Satisfaction</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.foodOrbit}>
            <span className={`${styles.orbitItem} ${styles.orbit1}`}>🥑</span>
            <span className={`${styles.orbitItem} ${styles.orbit2}`}>🍣</span>
            <span className={`${styles.orbitItem} ${styles.orbit3}`}>🥗</span>
            <span className={`${styles.orbitItem} ${styles.orbit4}`}>🍎</span>
            <span className={`${styles.orbitItem} ${styles.orbit5}`}>🥜</span>
            <span className={`${styles.orbitItem} ${styles.orbit6}`}>🍋</span>
            <div className={styles.orbitCenter}>🍽️</div>
          </div>
        </div>
      </section>

      {/* Thought of the Day */}
      {quote && (
        <section className={styles.quoteSection}>
          <div className={styles.quoteCard}>
            <div className={styles.quoteIcon}>💭</div>
            <h3 className={styles.quoteLabel}>Thought of the Day</h3>
            <blockquote className={styles.quoteText}>&ldquo;{quote.text}&rdquo;</blockquote>
            <cite className={styles.quoteAuthor}>— {quote.author}</cite>
          </div>
        </section>
      )}

      {/* Dish of the Day */}
      {dish && (
        <section className={styles.dishSection}>
          <h2 className={styles.sectionTitle}>
            <span>🍳</span> Dish of the Day
          </h2>
          <div className={styles.dishCard}>
            <div className={styles.dishImage}>
              <img src={dish.image} alt={dish.name} />
              <div className={styles.dishBadge}>{dish.cuisine}</div>
            </div>
            <div className={styles.dishInfo}>
              <h3 className={styles.dishName}>
                <span>{dish.emoji}</span> {dish.name}
              </h3>
              <p className={styles.dishDesc}>{dish.description}</p>
              <div className={styles.dishMeta}>
                <span className={styles.metaItem}>🔥 {dish.calories} cal</span>
                <span className={styles.metaItem}>⏱️ {dish.prepTime}</span>
                <span className={styles.metaItem}>📊 {dish.difficulty}</span>
              </div>
              <div className={styles.dishIngredients}>
                <h4>Quick Ingredients:</h4>
                <div className={styles.ingredientTags}>
                  {dish.ingredients.map((ing, i) => (
                    <span key={i} className={styles.ingredientTag}>{ing}</span>
                  ))}
                </div>
              </div>
              <button className="btn btn-accent" onClick={() => router.push('/auth')}>
                Try This Recipe →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>
          <span>✨</span> Why The Right Bites?
        </h2>
        <div className={styles.featureGrid}>
          {[
            { emoji: '🎯', title: 'Personalized Plans', desc: 'Meal plans tailored to your goals, tastes, and dietary needs' },
            { emoji: '🔥', title: 'Streak Tracking', desc: 'Stay motivated with daily streaks and achievement badges' },
            { emoji: '🏆', title: 'Compete & Share', desc: 'Challenge friends on the leaderboard and grow together' },
            { emoji: '💧', title: 'Water & Hydration', desc: 'Track water intake with drink suggestions throughout the day' },
            { emoji: '🏋️', title: 'Exercise Pairing', desc: 'Quick workouts matched to your meals and calorie intake' },
            { emoji: '🍩', title: 'Cheat Day Recovery', desc: 'Had a cheat day? We help you bounce back with smart tips' },
          ].map((f, i) => (
            <div key={i} className={`${styles.featureCard} animate-fade-in-up delay-${i + 1}`}>
              <span className={styles.featureEmoji}>{f.emoji}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerLogo}>🥗 The Right Bites</span>
          <p>Made with ❤️ for healthier living</p>
        </div>
      </footer>
    </div>
  );
}
