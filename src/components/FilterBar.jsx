import React from 'react';
import { Filter, Calendar, Tag, Search, RotateCcw, DollarSign } from 'lucide-react';

export const FilterBar = ({
  filters,
  onFilterChange,
  onResetFilters,
  categories,
  months,
  totalRecords,
  filteredCount
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 mb-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-400" />
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            Dashboard Filters
          </h3>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 font-medium">
            Showing {filteredCount} of {totalRecords} rows
          </span>
        </div>

        <button
          onClick={onResetFilters}
          className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {/* Search Keyword */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search description/notes..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl pl-9 pr-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Month Selector */}
        <div className="relative">
          <Calendar className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
          <select
            value={filters.month}
            onChange={(e) => onFilterChange('month', e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl pl-9 pr-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer transition"
          >
            <option value="ALL">All Months</option>
            {months.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Category Selector */}
        <div className="relative">
          <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl pl-9 pr-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer transition"
          >
            <option value="ALL">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Min Amount */}
        <div className="relative">
          <span className="text-xs text-slate-500 absolute left-3 top-2 font-bold">₹</span>
          <input
            type="number"
            placeholder="Min Amount"
            value={filters.minAmount}
            onChange={(e) => onFilterChange('minAmount', e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl pl-7 pr-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Max Amount */}
        <div className="relative">
          <span className="text-xs text-slate-500 absolute left-3 top-2 font-bold">₹</span>
          <input
            type="number"
            placeholder="Max Amount"
            value={filters.maxAmount}
            onChange={(e) => onFilterChange('maxAmount', e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl pl-7 pr-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 transition"
          />
        </div>
      </div>
    </div>
  );
};
