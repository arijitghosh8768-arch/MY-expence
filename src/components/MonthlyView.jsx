import React, { useState } from 'react';
import { Calendar, IndianRupee, Utensils, TrendingUp, AlertTriangle, Target } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { calculateMonthlyStats } from '../utils/calculations';

export const MonthlyView = ({ data, selectedYearMonth, onMonthChange, availableYearMonths }) => {
  const [pendingMonth, setPendingMonth] = useState(selectedYearMonth);
  const [isFetching, setIsFetching] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState(15000);

  React.useEffect(() => {
    setPendingMonth(selectedYearMonth);
  }, [selectedYearMonth]);

  const handleFetch = () => {
    setIsFetching(true);
    onMonthChange(pendingMonth);
    setTimeout(() => setIsFetching(false), 300);
  };

  const stats = calculateMonthlyStats(data, selectedYearMonth);

  // Category analysis data
  const catAnalysisData = Object.entries(stats.categoryTotals).map(([name, amount]) => ({
    name,
    Amount: amount
  })).sort((a, b) => b.Amount - a.Amount);

  // Budget calculations
  const budgetSpentPct = Math.min(100, Math.round((stats.total / (monthlyBudget || 1)) * 100));
  const remainingBudget = monthlyBudget - stats.total;

  return (
    <div className="space-y-6">
      {/* Month Selector Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Monthly Expense Dashboard</h2>
            <p className="text-xs text-slate-400">Track daily spending trends and category totals for the month</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Select Month:</span>
          <select
            value={pendingMonth}
            onChange={(e) => setPendingMonth(e.target.value)}
            className="bg-slate-950 text-blue-400 text-xs font-bold rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {availableYearMonths.map(m => (
              <option key={m.yearMonth} value={m.yearMonth}>
                {m.monthFullName} {m.year}
              </option>
            ))}
          </select>

          <button
            onClick={handleFetch}
            className={`px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 flex items-center gap-1 cursor-pointer ${
              isFetching ? 'animate-pulse bg-blue-700' : ''
            }`}
          >
            ✨ Fetch Data
          </button>
        </div>
      </div>

      {/* Budget Tracking Bar (Advanced Feature) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Monthly Budget Tracker
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Set Monthly Budget: ₹</span>
            <input
              type="number"
              value={monthlyBudget}
              onChange={(e) => setMonthlyBudget(Number(e.target.value))}
              className="bg-slate-950 text-slate-200 text-xs font-bold rounded-lg px-2.5 py-1 border border-slate-800 w-24 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">
              Spent: <strong className="text-white">₹{stats.total.toLocaleString('en-IN')}</strong> ({budgetSpentPct}%)
            </span>
            <span className={remainingBudget >= 0 ? "text-emerald-400" : "text-rose-400 font-bold"}>
              {remainingBudget >= 0 ? `Remaining: ₹${remainingBudget.toLocaleString('en-IN')}` : `Over budget by ₹${Math.abs(remainingBudget).toLocaleString('en-IN')}`}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                budgetSpentPct > 100 ? 'bg-rose-500' : budgetSpentPct > 80 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, budgetSpentPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Monthly Total</span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.total.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Total month spend</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Daily Average</span>
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.dailyAvg.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Across active days</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Meal Spending</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Utensils className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.mealTotal.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Lunch & Dinner total</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Highest Day</span>
            <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg font-black text-rose-400 truncate">{stats.highestDay}</div>
          <p className="text-[11px] text-slate-400 mt-1">Peak: ₹{stats.maxDayVal.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Main Charts: Daily Spending Trend & Category Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Spending Trend Line */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-slate-200 mb-1">Daily Spending Trend</h3>
          <p className="text-xs text-slate-400 mb-4">Spot expensive days across the month</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.dailyTrend} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="monthTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="dayNum" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`} />
                <Area type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#monthTrend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Analysis Horizontal Bar */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-slate-200 mb-1">Monthly Category Analysis</h3>
          <p className="text-xs text-slate-400 mb-4">Total spent per category for selected month</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={catAnalysisData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <XAxis type="number" stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                <YAxis type="category" dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} width={80} />
                <Tooltip formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`} />
                <Bar dataKey="Amount" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* GitHub-Style Calendar Heatmap (Advanced Feature) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-sm font-bold text-slate-200 mb-1">🔥 Daily Spending Heatmap</h3>
        <p className="text-xs text-slate-400 mb-4">Darker green indicates higher spending days</p>

        <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-15 gap-2">
          {stats.records.map((r, idx) => {
            const opacity = stats.maxDayVal > 0 ? (r.amount / stats.maxDayVal) : 0;
            return (
              <div
                key={idx}
                title={`${r.date}: ₹${r.amount.toLocaleString('en-IN')}`}
                className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex flex-col items-center justify-center transition hover:scale-105 cursor-pointer relative group"
              >
                <div
                  className="absolute inset-0 rounded-lg opacity-80 bg-emerald-500 pointer-events-none"
                  style={{ opacity: Math.max(0.1, opacity) }}
                />
                <span className="text-[10px] font-bold text-slate-300 relative z-10">{r.date.split(' ')[0]}</span>
                <span className="text-[9px] font-mono text-white relative z-10">₹{r.amount}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-sm font-bold text-slate-200 mb-3">Monthly Calendar Details Table</h3>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Day</th>
                <th className="py-3 px-4 text-right">Lunch</th>
                <th className="py-3 px-4 text-right">Dinner</th>
                <th className="py-3 px-4 text-right">Other</th>
                <th className="py-3 px-4 text-right">Total (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {stats.records.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/40">
                  <td className="py-2.5 px-4 font-semibold text-slate-200">{r.date}</td>
                  <td className="py-2.5 px-4 text-slate-400">{r.dayName}</td>
                  <td className="py-2.5 px-4 text-right font-mono">{r.lunchVal > 0 ? `₹${r.lunchVal}` : '-'}</td>
                  <td className="py-2.5 px-4 text-right font-mono">{r.dinnerVal > 0 ? `₹${r.dinnerVal}` : '-'}</td>
                  <td className="py-2.5 px-4 text-right font-mono">
                    {Math.max(0, r.amount - r.mealTotal) > 0 ? `₹${Math.max(0, r.amount - r.mealTotal)}` : '-'}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold text-white">₹{r.amount.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
