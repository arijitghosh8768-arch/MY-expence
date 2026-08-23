import React, { useState } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Search, Table as TableIcon } from 'lucide-react';

export const DataTable = ({ data, columns }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('timestamp');
  const [sortDirection, setSortDirection] = useState('desc');
  const itemsPerPage = 8;

  if (!data || data.length === 0) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
        No records match current filter criteria.
      </div>
    );
  }

  // Sorting
  const sortedData = [...data].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (valA === undefined) valA = a.rawRow?.[sortField] || '';
    if (valB === undefined) valB = b.rawRow?.[sortField] || '';

    if (typeof valA === 'string') {
      return sortDirection === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    }

    return sortDirection === 'asc' ? valA - valB : valB - valA;
  });

  // Pagination
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Determine dynamic column list to display in table
  const hasBreakdown = data[0]?.breakdown && Object.keys(data[0].breakdown).length > 0;
  const breakdownCols = hasBreakdown ? Object.keys(data[0].breakdown) : [];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TableIcon className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-slate-200">Parsed Data Records</h3>
        </div>
        <span className="text-xs text-slate-400 font-medium">
          Showing page {currentPage} of {totalPages || 1}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th
                onClick={() => handleSort('timestamp')}
                className="py-3 px-4 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center gap-1">
                  Date <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => handleSort('category')}
                className="py-3 px-4 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center gap-1">
                  Category <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => handleSort('amount')}
                className="py-3 px-4 text-right cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center justify-end gap-1">
                  Amount (₹) <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => handleSort('month')}
                className="py-3 px-4 cursor-pointer hover:text-white transition"
              >
                <div className="flex items-center gap-1">
                  Month <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>

              {/* Render special breakdown column headers if present */}
              {breakdownCols.map(col => (
                <th key={col} className="py-3 px-4 text-right text-slate-400">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium">
            {paginatedData.map((row) => (
              <tr key={row.id} className="hover:bg-slate-800/40 transition">
                <td className="py-3 px-4 font-semibold text-slate-200 whitespace-nowrap">
                  {row.date}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2.5 py-1 rounded-md bg-slate-800 text-blue-300 font-medium border border-slate-700/60 inline-block">
                    {row.category}
                  </span>
                </td>
                <td className="py-3 px-4 text-right font-black text-white whitespace-nowrap">
                  ₹{row.amount.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4 text-slate-400 whitespace-nowrap">
                  {row.month}
                </td>

                {breakdownCols.map(col => (
                  <td key={col} className="py-3 px-4 text-right text-slate-400 font-mono">
                    {row.breakdown[col] > 0 ? `₹${row.breakdown[col].toLocaleString('en-IN')}` : '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-slate-400">
          Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} records
        </span>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-slate-300 font-bold px-2">
            {currentPage} / {totalPages || 1}
          </span>
          <button
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
