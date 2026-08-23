import React from 'react';
import { Calendar, IndianRupee, Utensils, TrendingUp } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { calculateYearlyStats } from '../utils/calculations';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#f97316'];

export const YearlyView = ({ data }) => {
  const stats = calculateYearlyStats(data);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center gap-3 shadow-lg">
        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Yearly Financial Overview</h2>
          <p className="text-xs text-slate-400">Year-wide spending trends, food ratios, and monthly summaries</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Total Year Spending</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.totalYear.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Full year aggregate</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Average Monthly</span>
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.avgMonthly.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Per month average</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Total Food Spending</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Utensils className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-white">₹{stats.totalFood.toLocaleString('en-IN')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Meal expenses</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase">Highest Day</span>
            <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg font-black text-rose-400 truncate">{stats.highestDay}</div>
          <p className="text-[11px] text-slate-400 mt-1">Peak: ₹{stats.highestDayVal.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Main Charts: Monthly Trend Line & Yearly Category Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend Line */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-slate-200 mb-1">Monthly Spending Trend</h3>
          <p className="text-xs text-slate-400 mb-4">Jan → Dec comparison of total and food spend</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.monthlyTrend} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`} />
                <Legend />
                <Line type="monotone" dataKey="Total" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Food" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Yearly Category Donut */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-slate-200 mb-1">Yearly Category Share</h3>
          <p className="text-xs text-slate-400 mb-4">Percentage spent on each category for full year</p>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.categoryDonut}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {stats.categoryDonut.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Summary Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-sm font-bold text-slate-200 mb-3">Monthly Summary Table</h3>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase">
              <tr>
                <th className="py-3 px-4">Month</th>
                <th className="py-3 px-4 text-right">Total (₹)</th>
                <th className="py-3 px-4 text-right">Lunch (₹)</th>
                <th className="py-3 px-4 text-right">Dinner (₹)</th>
                <th className="py-3 px-4 text-right">Other (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {stats.monthlySummary.map((m, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-semibold text-slate-200">{m.month}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-white">₹{m.total.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 text-right font-mono">₹{m.lunch.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 text-right font-mono">₹{m.dinner.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 text-right font-mono">₹{m.other.toLocaleString('en-IN')}</td>
                </tr>
              ))}
              <tr className="bg-slate-950 font-black text-white border-t-2 border-slate-700">
                <td className="py-3 px-4 text-emerald-400">Total Year</td>
                <td className="py-3 px-4 text-right text-emerald-400 font-mono text-sm">
                  ₹{stats.totalYear.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4 text-right font-mono">-</td>
                <td className="py-3 px-4 text-right font-mono">-</td>
                <td className="py-3 px-4 text-right font-mono">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
