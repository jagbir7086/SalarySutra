export function calculateDistribution2(Salary) {
  const sal = parseFloat(Salary);
  if (isNaN(sal)) return null;
  const expenses = sal * 0.8;
  const savings = sal * 0.2;

  return {
    expenses: expenses.toFixed(2),
    savings: savings.toFixed(2),

    // Expenses breakdown
    housing: (expenses * 0.4).toFixed(2), // ~40% of expenses
    food: (expenses * 0.3).toFixed(2), // ~30% of expenses
    transport: (expenses * 0.2).toFixed(2), // ~20% of expenses
    healthcare: (expenses * 0.1).toFixed(2), // ~10% of Needs
    lifestyle: (expenses * 0.4).toFixed(2), // ~40% of expenses
    travel: (expenses * 0.35).toFixed(2), // ~35% of expenses
    entertainment: (expenses * 0.25).toFixed(2), // ~25% of expenses

    // Savings breakdown
    emergencyFund: (savings * 0.25).toFixed(2), // 25% of Savings
    investments: (savings * 0.5).toFixed(2), // 50% of Savings
    insurance: (savings * 0.25).toFixed(2), // 25% of Savings
  };
}
