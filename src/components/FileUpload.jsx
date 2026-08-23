import React, { useState } from 'react';
import { Upload, FileSpreadsheet, AlertCircle, PlayCircle, FileText, CheckCircle2 } from 'lucide-react';
import { SAMPLE_DATASETS } from '../utils/sampleData';

export const FileUpload = ({ onFileUpload, onSelectSample, error, setError }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcess(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcess(e.target.files[0]);
    }
  };

  const validateAndProcess = (file) => {
    const validExts = ['.xlsx', '.xls', '.csv'];
    const nameLower = file.name.toLowerCase();
    const isValid = validExts.some(ext => nameLower.endsWith(ext));

    if (!isValid) {
      setError("Invalid file format. Please upload a .xlsx, .xls, or .csv file.");
      return;
    }
    setError(null);
    onFileUpload(file);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-semibold uppercase tracking-wider">
          Browser-Based Processing — 100% Private
        </span>
        <h2 className="text-3xl lg:text-4xl font-extrabold text-white mt-3 tracking-tight">
          Visualize Any Excel File Instantly
        </h2>
        <p className="text-slate-400 mt-2 max-w-xl mx-auto text-sm">
          Upload your spreadsheet to auto-detect monthly spending, categories, daily trends, and transaction tables without setting up database rules.
        </p>
      </div>

      {/* Main Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 backdrop-blur-sm ${
          isDragging
            ? 'border-blue-500 bg-blue-500/10 scale-[1.01]'
            : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900/90'
        }`}
      >
        <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/20 shadow-inner">
          <Upload className="w-8 h-8" />
        </div>

        <h3 className="text-lg font-bold text-slate-200 mb-1">
          Drag & Drop your Excel file here
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Supports <span className="text-slate-200 font-semibold">.xlsx</span>, <span className="text-slate-200 font-semibold">.xls</span>, and <span className="text-slate-200 font-semibold">.csv</span> files
        </p>

        <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl cursor-pointer shadow-lg shadow-blue-500/25 transition active:scale-95">
          <FileSpreadsheet className="w-4 h-4" />
          Browse Files
          <input
            type="file"
            accept=".xlsx, .xls, .csv"
            onChange={handleFileInput}
            className="hidden"
          />
        </label>
      </div>

      {/* Error Alert Box */}
      {error && (
        <div className="mt-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-bold text-sm text-rose-200">{error}</p>
            <p>Please check your file structure and retry:</p>
            <ul className="list-disc list-inside space-y-0.5 text-slate-400">
              <li>First row contains clear column headers (e.g. Date, Category, Amount)</li>
              <li>One record / transaction per row</li>
              <li>Dates formatted appropriately</li>
            </ul>
          </div>
        </div>
      )}

      {/* Sample / Demo Spreadsheets Section */}
      <div className="mt-10 pt-8 border-t border-slate-800">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <PlayCircle className="w-4 h-4 text-blue-400" />
          Or try a sample demo dataset
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SAMPLE_DATASETS.map((dataset, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSample(dataset)}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-800/80 text-left transition flex items-start justify-between group cursor-pointer"
            >
              <div>
                <h5 className="text-sm font-bold text-slate-200 group-hover:text-blue-400 transition">
                  {dataset.name}
                </h5>
                <p className="text-xs text-slate-400 mt-1">{dataset.description}</p>
              </div>
              <FileText className="w-5 h-5 text-slate-500 group-hover:text-blue-400 shrink-0 mt-1 transition" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
