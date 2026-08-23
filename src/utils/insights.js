/**
 * Smart Insights Engine - Calculates deterministic insights from filtered dataset
 */
export const generateSmartInsights = (data) => {
  if (!data || data.length === 0) {
    return [
      { text: "No expense data available for current selection.", type: "neutral" }
    ];
  }

  const insights = [];

  // Total amount
  const totalSpend = data.reduce((sum, item) => sum + item.amount, 0);
  const transactionCount = data.length;

  // 1. Category aggregation
  const catTotals = {};
  data.forEach(item => {
    catTotals[item.category] = (catTotals[item.category] || 0) + item.amount;
  });

  const sortedCategories = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  if (sortedCategories.length > 0) {
    const topCategory = sortedCategories[0];
    const topCategoryPct = totalSpend > 0 ? ((topCategory[1] / totalSpend) * 100).toFixed(1) : 0;
    insights.push({
      text: `${topCategory[0]} is your largest expense category (₹${topCategory[1].toLocaleString('en-IN')} — ${topCategoryPct}% of total spend).`,
      type: "highlight"
    });
  }

  // 2. Highest Spending Day
  const dayTotals = {};
  data.forEach(item => {
    dayTotals[item.date] = (dayTotals[item.date] || 0) + item.amount;
  });

  const sortedDays = Object.entries(dayTotals).sort((a, b) => b[1] - a[1]);
  if (sortedDays.length > 0) {
    const highestDay = sortedDays[0];
    insights.push({
      text: `Your highest-spending day was ${highestDay[0]} (Total: ₹${highestDay[1].toLocaleString('en-IN')}).`,
      type: "warning"
    });
  }

  // 3. Month over Month (MoM) comparison
  const monthTotals = {};
  data.forEach(item => {
    monthTotals[item.yearMonth] = (monthTotals[item.yearMonth] || 0) + item.amount;
  });

  const sortedMonths = Object.keys(monthTotals).sort();
  if (sortedMonths.length >= 2) {
    const lastMonthKey = sortedMonths[sortedMonths.length - 1];
    const prevMonthKey = sortedMonths[sortedMonths.length - 2];

    const lastVal = monthTotals[lastMonthKey];
    const prevVal = monthTotals[prevMonthKey];

    if (prevVal > 0) {
      const pctChange = (((lastVal - prevVal) / prevVal) * 100).toFixed(1);
      const isIncrease = pctChange >= 0;
      insights.push({
        text: `Recent month spending ${isIncrease ? 'increased' : 'decreased'} by ${Math.abs(pctChange)}% compared with the previous month.`,
        type: isIncrease ? "alert" : "positive"
      });
    }
  }

  // 4. Daily average calculation
  const uniqueDatesCount = Object.keys(dayTotals).length;
  const avgDaily = uniqueDatesCount > 0 ? Math.round(totalSpend / uniqueDatesCount) : 0;
  insights.push({
    text: `Average daily spending across active days is ₹${avgDaily.toLocaleString('en-IN')}.`,
    type: "info"
  });

  // 5. Special column insights (Phone/Google/Groceries)
  let phoneSum = 0;
  let googleSum = 0;
  let grocerySum = 0;

  data.forEach(item => {
    if (item.breakdown) {
      Object.keys(item.breakdown).forEach(k => {
        const lowerK = k.toLowerCase();
        if (lowerK.includes('phone')) phoneSum += item.breakdown[k];
        if (lowerK.includes('google')) googleSum += item.breakdown[k];
        if (lowerK.includes('gr&one') || lowerK.includes('grocery')) grocerySum += item.breakdown[k];
      });
    }
  });

  if (phoneSum > 0 || googleSum > 0) {
    insights.push({
      text: `Tech & Telecom Expenses: Phone bill totaled ₹${phoneSum.toLocaleString('en-IN')} and Google services totaled ₹${googleSum.toLocaleString('en-IN')}.`,
      type: "highlight"
    });
  }

  return insights;
};
