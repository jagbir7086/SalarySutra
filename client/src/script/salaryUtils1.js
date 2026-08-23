export function calculateDistribution1(Salary) {
    const sal = parseFloat(Salary);
    if (isNaN(sal)) return null;
    const needs = sal * 0.5;
    const wants = sal * 0.3;
    const savings = sal * 0.2;

    
    return {
      needs: needs.toFixed(2),
      wants: wants.toFixed(2),
      savings: savings.toFixed(2),

      // Needs breakdown
      housing: (needs * 0.4).toFixed(2), // ~40% of Needs
      food: (needs * 0.3).toFixed(2), // ~30% of Needs
      transport: (needs * 0.2).toFixed(2), // ~20% of Needs
      healthcare: (needs * 0.1).toFixed(2), // ~10% of Needs

      // Savings breakdown
      emergencyFund: (savings * 0.25).toFixed(2), // 25% of Savings
      investments: (savings * 0.5).toFixed(2), // 50% of Savings
      insurance: (savings * 0.25).toFixed(2), // 25% of Savings

      // Wants breakdown
      lifestyle: (wants * 0.4).toFixed(2), // ~40% of Wants
      travel: (wants * 0.35).toFixed(2), // ~35% of Wants
      entertainment: (wants * 0.25).toFixed(2), // ~25% of Wants
    };
}