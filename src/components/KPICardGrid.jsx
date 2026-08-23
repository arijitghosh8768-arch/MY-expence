import React from 'react';
import { IndianRupee, Calendar, TrendingUp, Tag, Hash, CalendarDays } from 'lucide-react';

export const KPICardGrid = ({ data }) => {
  if (!data || data.length === 0) return null;

  const totalSpend = data.reduce((sum, item) => sum + item.amount, 0);
  const transactionCount = data.length;

  // Monthly totals calculation
  const monthTotals = {};
  data.forEach(item => {
    monthTotals[item.month] = (monthTotals[item.month] || 0) + item.amount;
  });

  const monthsCount = Object.keys(monthTotals).length || 1;
  const avgMonthlySpend = Math.round(totalSpend / monthsCount);

  // Highest spending month
  let highestMonth = "N/A";
  let maxMonthVal = 0;
  Object.entries(monthTotals).forEach(([m, val]) => {
    if (val > maxMonthVal) {
      maxMonthVal = val;
      highestMonth = m;
    }
  });

  // Highest spending category
  const catTotals = {};
  data.forEach(item => {
    catTotals[item.category] = (catTotals[item.category] || 0) + item.amount;
  });

  let topCategory = "N/A";
  let maxCatVal = 0;
  Object.entries(catTotals).forEach(([cat, val]) => {
    if (val > maxCatVal) {
      maxCatVal = val;
      topCategory = cat;
    }
  });

  // Current Month Spend (assuming current active month in dataset or August)
  const sortedYearMonths = [...new Set(data.map(d => d.yearMonth))].sort();
  const latestYM = sortedYearMonths[sortedYearMonths.length - 1];
  const currentMonthData = data.filter(d => d.yearMonth === latestYM);
  const currentMonthSpend = currentMonthData.reduce((sum, item) => sum + item.amount, 0);
  const currentMonthLabel = currentMonthData[0]?.month || "Current";

  const cards = [
    {
      title: "Total Spend",
      value: `₹${totalSpend.toLocaleString('en-IN')}`,
      subtitle: "Across selected dataset",
      icon: IndianRupee,
      color: "from-blue-600 to-indigo-600",
      textColor: "text-blue-400"
    },
    {
      title: "Avg Monthly Spend",
      value: `₹${avgMonthlySpend.toLocaleString('en-IN')}`,
      subtitle: `Over ${monthsCount} month(s)`,
      icon: Calendar,
      color: "from-indigo-600 to-purple-600",
      textColor: "text-indigo-400"
    },
    {
      title: "Highest Month",
      value: highestMonth,
      subtitle: maxMonthVal > 0 ? `₹${maxMonthVal.toLocaleString('en-IN')}` : "No data",
      icon: TrendingUp,
      color: "from-rose-600 to-orange-600",
      textColor: "text-rose-400"
    },
    {
      title: "Top Category",
      value: topCategory,
      subtitle: maxCatVal > 0 ? `₹${maxCatVal.toLocaleString('en-IN')}` : "No data",
      icon: Tag,
      color: "from-emerald-600 to-teal-600",
      textColor: "text-emerald-400"
    },
    {
      title: "Transactions",
      value: transactionCount.toString(),
      subtitle: "Total records parsed",
      icon: Hash,
      color: "from-amber-600 to-yellow-600",
      textColor: "text-amber-400"
    },
    {
      title: `${currentMonthLabel} Month Spend`,
      value: `₹${currentMonthSpend.toLocaleString('en-IN')}`,
      subtitle: `Latest period spending`,
      icon: CalendarDays,
      color: "from-cyan-600 to-blue-600",
      textColor: "text-cyan-400"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div
            key={idx}
            className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-lg relative overflow-hidden flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider truncate">
                {card.title}
              </span>
              <div className={`p-1.5 rounded-lg bg-gradient-to-br ${card.color} text-white shadow-md`}>
                <IconComponent className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="text-lg lg:text-xl font-black text-white tracking-tight truncate">
                {card.value}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 truncate">{card.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
