'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext(null);

const defaultUser = {
  isLoggedIn: false,
  username: '',
  onboardingComplete: false,
  onboardingStep: 0,
  goal: null,
  cuisines: [],
  favorites: [],
  dislikes: [],
  dietType: null,
  weight: 70,
  height: 170,
  eatingHabits: [],
  planType: null,       // 'routine' | 'goal'
  planDuration: 1,      // months
  planCycle: 'weekly',  // 'weekly' | '10-day'
  targetWeight: null,
  mealsPerDay: 3,
  dietPreference: 'balanced', // 'liquid' | 'solid' | 'balanced'
  medicinalFood: false,
  // Tracking
  streak: 7,
  waterGlasses: 0,
  completedMeals: [],
  cheatDaysUsed: 0,
  weeklyLog: [
    { day: 'Mon', adherence: 90, calories: 1800 },
    { day: 'Tue', adherence: 85, calories: 1750 },
    { day: 'Wed', adherence: 95, calories: 1820 },
    { day: 'Thu', adherence: 80, calories: 1900 },
    { day: 'Fri', adherence: 70, calories: 2100 },
    { day: 'Sat', adherence: 60, calories: 2300 },
    { day: 'Sun', adherence: 88, calories: 1850 },
  ],
  weightHistory: [
    { date: '2025-04-01', weight: 78 },
    { date: '2025-04-08', weight: 77.5 },
    { date: '2025-04-15', weight: 77.1 },
    { date: '2025-04-22', weight: 76.4 },
    { date: '2025-04-29', weight: 75.8 },
    { date: '2025-05-06', weight: 75.2 },
  ],
  // Social
  friends: [
    { id: 1, name: 'Aarav Sharma', avatar: '🧑‍🦱', streak: 12, score: 850, rank: 1 },
    { id: 2, name: 'Priya Patel', avatar: '👩', streak: 9, score: 720, rank: 2 },
    { id: 3, name: 'Rahul Verma', avatar: '👨‍🦰', streak: 15, score: 920, rank: 3 },
    { id: 4, name: 'Sneha Gupta', avatar: '👩‍🦳', streak: 6, score: 580, rank: 4 },
    { id: 5, name: 'Vikram Singh', avatar: '🧔', streak: 11, score: 810, rank: 5 },
  ],
  // Notifications
  notifications: [
    { id: 1, type: 'meal', title: 'Time for Breakfast! 🌅', message: 'Start your day right with a Greek Yogurt Parfait', time: '8:00 AM', read: false },
    { id: 2, type: 'streak', title: '7 Day Streak! 🔥', message: "You've been consistent for a week. Keep it going!", time: '9:00 AM', read: false },
    { id: 3, type: 'water', title: 'Hydration Check 💧', message: "You've had 3/8 glasses today. Time for another!", time: '11:30 AM', read: true },
    { id: 4, type: 'calorie', title: 'Calorie Update 📊', message: 'You have consumed 820 cal. 1180 cal remaining for today.', time: '1:30 PM', read: true },
    { id: 5, type: 'motivation', title: 'Keep Going! 💪', message: "It's been 4 hours since your last meal. Stay strong on your plan!", time: '5:30 PM', read: false },
    { id: 6, type: 'summary', title: 'Weekly Summary 📈', message: 'You followed 82% of your plan this week. Up 5% from last week!', time: 'Yesterday', read: true },
    { id: 7, type: 'cheat', title: 'Cheat Day Recovery 🏃', message: 'Had pizza yesterday? A 30-min walk today will balance it out!', time: 'Yesterday', read: true },
  ],
};

export function UserProvider({ children }) {
  const [user, setUser] = useState(defaultUser);

  useEffect(() => {
    const saved = localStorage.getItem('rightbites_user');
    if (saved) {
      try {
        setUser({ ...defaultUser, ...JSON.parse(saved) });
      } catch (e) {
        console.error('Failed to parse saved user data');
      }
    }
  }, []);

  const updateUser = (updates) => {
    setUser(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem('rightbites_user', JSON.stringify(next));
      return next;
    });
  };

  const login = (username) => {
    updateUser({ isLoggedIn: true, username });
  };

  const logout = () => {
    localStorage.removeItem('rightbites_user');
    setUser(defaultUser);
  };

  const completeOnboarding = () => {
    updateUser({ onboardingComplete: true });
  };

  const addWaterGlass = () => {
    updateUser({ waterGlasses: Math.min(user.waterGlasses + 1, 12) });
  };

  const toggleMealComplete = (mealId) => {
    const completed = user.completedMeals.includes(mealId)
      ? user.completedMeals.filter(id => id !== mealId)
      : [...user.completedMeals, mealId];
    updateUser({ completedMeals: completed });
  };

  const markNotificationRead = (notifId) => {
    const notifications = user.notifications.map(n =>
      n.id === notifId ? { ...n, read: true } : n
    );
    updateUser({ notifications });
  };

  const resetDemo = () => {
    localStorage.removeItem('rightbites_user');
    setUser(defaultUser);
  };

  return (
    <UserContext.Provider value={{
      user,
      updateUser,
      login,
      logout,
      completeOnboarding,
      addWaterGlass,
      toggleMealComplete,
      markNotificationRead,
      resetDemo,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
