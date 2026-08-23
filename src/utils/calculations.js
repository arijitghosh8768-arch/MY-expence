/**
 * Financial Calculations Engine for Personal Pay Visualizer
 */

export const calculateDailyStats = (data, selectedDateISO) => {
  const dayRecords = data.filter(d => d.dateISO === selectedDateISO);
  if (!dayRecords || dayRecords.length === 0) {
    return {
      total: 0,
      mealTotal: 0,
      otherTotal: 0,
      highestCategory: 'None',
      breakdownList: []
    };
  }

  const record = dayRecords[0];
  const breakdownList = [];
  const catTotals = {};

  Object.entries(record.breakdown).forEach(([cat, val]) => {
    if (val > 0) {
      breakdownList.push({ category: cat, amount: val });
      catTotals[cat] = (catTotals[cat] || 0) + val;
    }
  });

  const mealTotal = record.mealTotal;
  const otherTotal = Math.max(0, record.amount - mealTotal);

  let highestCategory = 'None';
  let maxVal = 0;
  Object.entries(catTotals).forEach(([c, v]) => {
    if (v > maxVal) {
      maxVal = v;
      highestCategory = c;
    }
  });

  return {
    total: record.amount,
    mealTotal,
    otherTotal,
    highestCategory,
    breakdownList,
    dayName: record.dayName,
    dateStr: record.date
  };
};

export const calculateMonthlyStats = (data, selectedYearMonth) => {
  const monthRecords = data.filter(d => d.yearMonth === selectedYearMonth);
  if (!monthRecords || monthRecords.length === 0) {
    return {
      total: 0,
      dailyAvg: 0,
      mealTotal: 0,
      highestDay: 'N/A',
      categoryTotals: {},
      dailyTrend: [],
      records: []
    };
  }

  let total = 0;
  let mealTotal = 0;
  const catTotals = {};
  const dayTotals = {};

  monthRecords.forEach(r => {
    total += r.amount;
    mealTotal += r.mealTotal;
    dayTotals[r.date] = (dayTotals[r.date] || 0) + r.amount;

    Object.entries(r.breakdown).forEach(([c, v]) => {
      catTotals[c] = (catTotals[c] || 0) + v;
    });
  });

  const activeDaysCount = Object.keys(dayTotals).length || 1;
  const dailyAvg = Math.round(total / activeDaysCount);

  let highestDay = 'N/A';
  let maxDayVal = 0;
  Object.entries(dayTotals).forEach(([day, val]) => {
    if (val > maxDayVal) {
      maxDayVal = val;
      highestDay = day;
    }
  });

  const dailyTrend = monthRecords
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(r => ({
      dayNum: r.date.split(' ')[0],
      date: r.date,
      amount: r.amount,
      meal: r.mealTotal
    }));

  return {
    total,
    dailyAvg,
    mealTotal,
    highestDay,
    maxDayVal,
    categoryTotals: catTotals,
    dailyTrend,
    records: monthRecords
  };
};

export const calculateYearlyStats = (data) => {
  if (!data || data.length === 0) {
    return {
      totalYear: 0,
      avgMonthly: 0,
      totalFood: 0,
      highestDay: 'N/A',
      monthlyTrend: [],
      categoryDonut: [],
      monthlySummary: []
    };
  }

  let totalYear = 0;
  let totalFood = 0;
  const monthMap = {};
  const catMap = {};
  const dayTotals = {};

  data.forEach(r => {
    totalYear += r.amount;
    totalFood += r.mealTotal;

    dayTotals[r.date] = (dayTotals[r.date] || 0) + r.amount;

    if (!monthMap[r.monthFullName]) {
      monthMap[r.monthFullName] = { month: r.monthFullName, monthShort: r.month, total: 0, lunch: 0, dinner: 0, other: 0 };
    }

    monthMap[r.monthFullName].total += r.amount;
    monthMap[r.monthFullName].lunch += r.lunchVal;
    monthMap[r.monthFullName].dinner += r.dinnerVal;
    monthMap[r.monthFullName].other += Math.max(0, r.amount - r.mealTotal);

    Object.entries(r.breakdown).forEach(([c, v]) => {
      catMap[c] = (catMap[c] || 0) + v;
    });
  });

  const activeMonthsCount = Object.keys(monthMap).length || 1;
  const avgMonthly = Math.round(totalYear / activeMonthsCount);

  let highestDay = 'N/A';
  let maxDayVal = 0;
  Object.entries(dayTotals).forEach(([d, v]) => {
    if (v > maxDayVal) {
      maxDayVal = v;
      highestDay = d;
    }
  });

  const monthOrder = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const monthlySummary = Object.values(monthMap).sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month));

  const monthlyTrend = monthlySummary.map(m => ({
    month: m.monthShort,
    Total: m.total,
    Food: m.lunch + m.dinner
  }));

  const categoryDonut = Object.entries(catMap).map(([name, value]) => ({ name, value }));

  return {
    totalYear,
    avgMonthly,
    totalFood,
    highestDay,
    highestDayVal: maxDayVal,
    monthlyTrend,
    categoryDonut,
    monthlySummary
  };
};
