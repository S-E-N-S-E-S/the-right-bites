export const funFacts = [
  { fact: "Honey never spoils. Archaeologists have found 3,000-year-old honey in Egyptian tombs that's still edible!", emoji: "🍯" },
  { fact: "Bananas are berries, but strawberries aren't! Botanically speaking, a berry comes from a single flower with one ovary.", emoji: "🍌" },
  { fact: "Carrots were originally purple before the 17th century. Orange carrots were bred by the Dutch!", emoji: "🥕" },
  { fact: "Dark chocolate contains more antioxidants than blueberries and can improve brain function.", emoji: "🍫" },
  { fact: "Apples float in water because they're 25% air, making them less dense than water.", emoji: "🍎" },
  { fact: "Peanuts are not nuts — they're legumes! They grow underground, not on trees.", emoji: "🥜" },
  { fact: "Eating spicy food can boost your metabolism by up to 8% temporarily.", emoji: "🌶️" },
  { fact: "Cranberries bounce when they're ripe! Farmers actually use bounce boards to test them.", emoji: "🫐" },
  { fact: "Watermelon is 92% water, making it one of the most hydrating foods you can eat.", emoji: "🍉" },
  { fact: "Almonds are actually seeds, not nuts. They're the seed of the almond fruit!", emoji: "🌰" },
  { fact: "Your taste buds regenerate every 10-14 days. That's why flavors can change over time!", emoji: "👅" },
  { fact: "Cinnamon was once more valuable than gold and was used as currency in ancient Egypt.", emoji: "🪵" },
  { fact: "Avocados are actually a fruit, and they have more potassium than bananas!", emoji: "🥑" },
  { fact: "Eating slowly can help you lose weight. It takes 20 minutes for your brain to register fullness.", emoji: "🧠" },
  { fact: "The most expensive pizza in the world costs $12,000 and takes 72 hours to make!", emoji: "🍕" },
  { fact: "Broccoli contains more protein per calorie than steak! It's a true superfood.", emoji: "🥦" },
  { fact: "Chewing gum burns about 11 calories per hour. Not much, but it adds up!", emoji: "🫧" },
  { fact: "Coconut water can be used as a blood plasma substitute in emergencies!", emoji: "🥥" },
  { fact: "The average person eats about 35 tons of food in their lifetime!", emoji: "🍽️" },
  { fact: "Green tea can increase fat burning by 10-17% during exercise.", emoji: "🍵" },
  { fact: "Lemons contain more sugar than strawberries! The citric acid masks the sweetness.", emoji: "🍋" },
  { fact: "Eating an orange in the shower is an actual wellness trend. The steam enhances the aroma!", emoji: "🍊" },
  { fact: "Ginger has been used as medicine for over 5,000 years and can relieve nausea within minutes.", emoji: "🫚" },
  { fact: "Your stomach gets a new lining every 3-4 days to prevent it from digesting itself!", emoji: "🫀" },
];

export function getRandomFunFact() {
  return funFacts[Math.floor(Math.random() * funFacts.length)];
}

export function getFunFactByIndex(index) {
  return funFacts[index % funFacts.length];
}
