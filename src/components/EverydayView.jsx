import React from 'react';
import { Calendar, IndianRupee, Utensils, Tag, AlertCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { calculateDailyStats } from '../utils/calculations';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

export const EverydayView = ({ data, selectedDateISO, onDateChange, availableDates }) => {
  const [pendingDateISO, setPendingDateISO] = React.useState(selectedDateISO);
  const [isFetching, setIsFetching] = React.useState(false);

  React.useEffect(() => {
    setPendingDateISO(selectedDateISO);
  }, [selectedDateISO]);

  const handleFetch = () => {
    setIsFetching(true);
    onDateChange(pendingDateISO);
    setTimeout(() => setIsFetching(false), 300);
  };

  const stats = calculateDailyStats(data, selectedDateISO);
  const dayRecord = data.find(d => d.dateISO === selectedDateISO);

  // Dynamically extract categories present on this day or standard categories
  const dayBreakdown = dayRecord?.breakdown || {};
  const allCategoryKeys = Array.from(
    new Set([...Object.keys(dayBreakdown), "phone", "google", "gr&one", "exp", "Lunch", "Dinner"])
  );

  const barChartData = allCategoryKeys.map(cat => {
    let amt = 0;
    Object.keys(dayBreakdown).forEach(k => {
      if (k.toLowerCase() === cat.toLowerCase()) {
        amt += dayBreakdown[k];
      }
    });
    return { category: cat, Amount: amt };
  });

  // Circle/Donut Chart Data
  const donutData = barChartData.filter(item => item.Amount > 0);

  return (
    <div className="space-y-6">
      {/* Date Selector Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Everyday Spending Analysis</h2>
            <p className="text-xs text-slate-400">Select any specific date to view category breakdown</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Select Date:</span>
          <select
            value={pendingDateISO}
            onChange={(e) => setPendingDateISO(e.target.value)}
            className="bg-slate-950 text-emerald-400 text-xs font-bold rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-emerald-500 cursor-pointer"
          >
            {availableDates.map(d => (
              <option key={d.dateISO} value={d.dateISO}>
                {d.dateStr} ({d.dayName})
              </option>
            ))}
          </select>

          <button
            onClick={handleFetch}
            className={`px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 flex items-center gap-1 cursor-pointer ${
              isFetching ? 'animate-pulse bg-emerald-700' : ''
            }`}
          >
            ✨ Fetch Data
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Total Spending</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.total.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">{stats.dateStr}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Lunch + Dinner</span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
              <Utensils className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.mealTotal.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">De-duplicated meals</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Other Expenses</span>
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
              <Tag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.otherTotal.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Non-meal spending</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Top Category</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Tag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg font-black text-amber-400 truncate">{stats.highestCategory}</div>
          <p className="text-[11px] text-slate-400 mt-1">Highest spent item</p>
        </div>
      </div>

      {/* Main Visualizations: A. Daily Bar Chart & B. Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* A. Horizontal Bar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-slate-200 mb-1">Daily Category Breakdown</h3>
          <p className="text-xs text-slate-400 mb-4">Expense amount per tracked category</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={barChartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <XAxis type="number" stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                <YAxis type="category" dataKey="category" stroke="#64748b" tick={{ fontSize: 11 }} width={70} />
                <Tooltip
                  formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Bar dataKey="Amount" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* B. Daily Circle/Donut Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-slate-200 mb-1">Daily Category Share</h3>
          <p className="text-xs text-slate-400 mb-4">Percentage distribution of spending</p>

          <div className="h-64 w-full flex items-center justify-center">
            {donutData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="Amount"
                    nameKey="category"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`} />
                  <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-slate-500 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> No category expenses logged for this date.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Daily Details Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-sm font-bold text-slate-200 mb-3">Daily Details Table</h3>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase">
              <tr>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {barChartData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  <td className="py-2.5 px-4 font-semibold text-slate-200">{item.category}</td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold text-white">
                    {item.Amount > 0 ? `₹${item.Amount.toLocaleString('en-IN')}` : '-'}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-950 font-black text-white border-t-2 border-slate-700">
                <td className="py-3 px-4 text-emerald-400">Total</td>
                <td className="py-3 px-4 text-right text-emerald-400 font-mono text-sm">
                  ₹{stats.total.toLocaleString('en-IN')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
