export const mockUser = {
  name: "Alex",
  username: "alex_student",
  points: 2840,
  streak: 7,
  level: 12,
  avatar: null,
};

export const mockBalance = {
  sandbox: 1250,
  currency: "₹",
};

export const mockTransactions = [
  { id: 1, type: "food", merchant: "Campus Cafe", amount: -85, date: "Today" },
  { id: 2, type: "education", merchant: "Udemy Course", amount: -299, date: "Yesterday" },
  { id: 3, type: "deposit", merchant: "Allowance", amount: 500, date: "2 days ago" },
  { id: 4, type: "shopping", merchant: "Amazon", amount: -450, date: "3 days ago" },
];

export const mockBudgets = [
  { category: "Food", spent: 1200, limit: 2000, icon: "🍔" },
  { category: "Entertainment", spent: 450, limit: 800, icon: "🎮" },
  { category: "Shopping", spent: 1200, limit: 1500, icon: "🛍️" },
];

export const mockPrivacyScore = 78;

export const mockLeaderboard = [
  { rank: 1, name: "Priya", points: 4520 },
  { rank: 2, name: "Rahul", points: 3980 },
  { rank: 3, name: "Sneha", points: 3650 },
  { rank: 4, name: "Alex", points: 2840 },
  { rank: 5, name: "Vikram", points: 2100 },
];

export const mockDailyChallenges = [
  { id: 1, title: "Complete a sandbox payment", points: 50, done: true },
  { id: 2, title: "Take privacy quiz", points: 75, done: false },
  { id: 3, title: "Set a budget limit", points: 40, done: false },
];

export const mockSavingsGoals = [
  { name: "New Laptop", target: 45000, current: 18000, icon: "💻" },
  { name: "Gym Membership", target: 3000, current: 1500, icon: "🏋️" },
];

export const mockAchievements = [
  { id: 1, name: "First Payment", icon: "💳", unlocked: true },
  { id: 2, name: "Budget Master", icon: "📊", unlocked: true },
  { id: 3, name: "Scam Savvy", icon: "🛡️", unlocked: false },
  { id: 4, name: "Privacy Pro", icon: "🔒", unlocked: false },
];

export const mockAlerts = [
  { type: "warning", text: "Food budget at 60%", time: "2h ago" },
  { type: "info", text: "New privacy tip available", time: "5h ago" },
];
