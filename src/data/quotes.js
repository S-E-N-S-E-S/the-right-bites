export const quotes = [
  { text: "Let food be thy medicine and medicine be thy food.", author: "Hippocrates" },
  { text: "The only time to eat diet food is while waiting for the steak to cook.", author: "Julia Child" },
  { text: "One cannot think well, love well, sleep well, if one has not dined well.", author: "Virginia Woolf" },
  { text: "Your diet is a bank account. Good food choices are good investments.", author: "Bethenny Frankel" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "To eat is a necessity, but to eat intelligently is an art.", author: "François de La Rochefoucauld" },
  { text: "The food you eat can be either the safest and most powerful form of medicine or the slowest form of poison.", author: "Ann Wigmore" },
  { text: "Eat breakfast like a king, lunch like a prince, and dinner like a pauper.", author: "Adelle Davis" },
  { text: "He who has health has hope, and he who has hope has everything.", author: "Arabian Proverb" },
  { text: "Healthy eating is a way of life, so it's important to establish routines that are simple, realistically, and ultimately livable.", author: "Horace" },
  { text: "When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.", author: "Ayurvedic Proverb" },
  { text: "Life is too short to eat boring food.", author: "Unknown" },
  { text: "An apple a day keeps the doctor away, but if the doctor is cute forget the fruit.", author: "Unknown" },
  { text: "Don't dig your grave with your own knife and fork.", author: "English Proverb" },
  { text: "Cooking is like love. It should be entered into with abandon or not at all.", author: "Harriet Van Horne" },
  { text: "The belly rules the mind.", author: "Spanish Proverb" },
  { text: "Good food is the foundation of genuine happiness.", author: "Auguste Escoffier" },
  { text: "You are what you eat, so don't be fast, cheap, easy, or fake.", author: "Unknown" },
  { text: "Every time you eat is an opportunity to nourish your body.", author: "Unknown" },
  { text: "A balanced diet is a cookie in each hand... just kidding, eat your veggies!", author: "Unknown" },
];

export function getTodaysQuote() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  return quotes[dayOfYear % quotes.length];
}

export function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
