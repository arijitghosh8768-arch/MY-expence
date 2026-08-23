import React from 'react';
import { CreditCard, Upload, RefreshCw, Moon, Sun, Layers, Sparkles } from 'lucide-react';

export const Navbar = ({
  activeTab,
  onTabChange,
  onUploadClick,
  onReset,
  isDarkMode,
  onToggleTheme,
  sheetNames,
  currentSheet,
  onSheetChange,
  isAllSheetsMode,
  onAnalyzeAllSheets,
  onOpenAIAnalyst
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
      {/* Logo & Brand */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-xl shadow-lg shadow-emerald-500/20 text-white">
          <CreditCard className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
            Pay Visualizer
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold uppercase">
              Personal Edition
            </span>
          </h1>
          <p className="text-xs text-slate-400">Everyday, Monthly & Yearly Personal Finance Dashboard</p>
        </div>
      </div>

      {/* Main View Tab Navigation (Everyday | Monthly | Yearly) */}
      <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 shadow-inner">
        <button
          onClick={() => onTabChange('everyday')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'everyday'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Everyday
        </button>
        <button
          onClick={() => onTabChange('monthly')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'monthly'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => onTabChange('yearly')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'yearly'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Yearly
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {sheetNames && sheetNames.length > 0 && (
          <div className="hidden sm:flex items-center bg-slate-800/80 rounded-lg p-1 border border-slate-700">
            <span className="text-xs text-slate-400 px-2 flex items-center gap-1 font-medium">
              <Layers className="w-3.5 h-3.5" /> Sheet:
            </span>
            <select
              value={isAllSheetsMode ? "ALL" : currentSheet}
              onChange={(e) => {
                if (e.target.value === "ALL") {
                  onAnalyzeAllSheets();
                } else {
                  onSheetChange(e.target.value);
                }
              }}
              className="bg-slate-900 text-slate-200 text-xs rounded-md px-2.5 py-1 focus:outline-none border border-slate-700 font-medium cursor-pointer"
            >
              {sheetNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
              {sheetNames.length > 1 && (
                <option value="ALL">✨ Analyze All Sheets Aggregate</option>
              )}
            </select>
          </div>
        )}

        <button
          onClick={onOpenAIAnalyst}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg text-xs font-semibold shadow-md transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" /> AI Analyst
        </button>

        <button
          onClick={onUploadClick}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold border border-slate-700 transition cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" /> Upload Excel
        </button>

        <button
          onClick={onReset}
          title="Reset Data"
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg border border-slate-700 transition cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <button
          onClick={onToggleTheme}
          title="Toggle Dark/Light Mode"
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg border border-slate-700 transition cursor-pointer"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
        </button>
      </div>
    </header>
  );
};
