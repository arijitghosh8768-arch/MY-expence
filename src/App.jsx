import React, { useState, useEffect } from 'react';
import { parseExcelFile, processRowsForDashboard } from './utils/excelParser';
import { Navbar } from './components/Navbar';
import { FileUpload } from './components/FileUpload';
import { EverydayView } from './components/EverydayView';
import { MonthlyView } from './components/MonthlyView';
import { YearlyView } from './components/YearlyView';
import { AIAnalystModal } from './components/AIAnalystModal';

export default function App() {
  const [workbookData, setWorkbookData] = useState(null);
  const [sheetNames, setSheetNames] = useState([]);
  const [currentSheet, setCurrentSheet] = useState('');
  const [isAllSheetsMode, setIsAllSheetsMode] = useState(false);

  // Main View Navigation State: 'everyday' | 'monthly' | 'yearly'
  const [activeTab, setActiveTab] = useState('everyday');

  // Selected Date and Month States
  const [selectedDateISO, setSelectedDateISO] = useState('');
  const [selectedYearMonth, setSelectedYearMonth] = useState('');

  // UI state
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [error, setError] = useState(null);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  // Sync dark mode class with html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Load sample dataset on initial launch if empty
  const handleFileUpload = async (file) => {
    try {
      setError(null);
      const parsed = await parseExcelFile(file);
      setWorkbookData(parsed.sheetsData);
      setSheetNames(parsed.sheetNames);
      setCurrentSheet(parsed.sheetNames[0]);
      setIsAllSheetsMode(false);
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.message || "Failed to parse spreadsheet file.");
    }
  };

  const handleSelectSample = (sample) => {
    setError(null);
    setWorkbookData(sample.sheets);
    const names = Object.keys(sample.sheets);
    setSheetNames(names);
    setCurrentSheet(names[0]);
    setIsAllSheetsMode(false);
  };

  const handleResetApp = () => {
    setWorkbookData(null);
    setSheetNames([]);
    setCurrentSheet('');
    setIsAllSheetsMode(false);
    setError(null);
  };

  // Combine rows based on current sheet
  let rawRowsToProcess = [];
  if (workbookData) {
    if (isAllSheetsMode) {
      Object.values(workbookData).forEach(rows => {
        rawRowsToProcess = rawRowsToProcess.concat(rows);
      });
    } else if (currentSheet && workbookData[currentSheet]) {
      rawRowsToProcess = workbookData[currentSheet];
    }
  }

  const { processed: processedData } = processRowsForDashboard(rawRowsToProcess);

  // Available unique Dates & Months for selectors
  const availableDates = Array.from(
    new Map(processedData.map(item => [item.dateISO, { dateISO: item.dateISO, dateStr: item.date, dayName: item.dayName }])).values()
  ).sort((a, b) => b.dateISO.localeCompare(a.dateISO));

  const availableYearMonths = Array.from(
    new Map(processedData.map(item => [item.yearMonth, { yearMonth: item.yearMonth, monthFullName: item.monthFullName, year: item.year }])).values()
  ).sort((a, b) => b.yearMonth.localeCompare(a.yearMonth));

  // Auto-set selected date/month if not selected or invalid
  useEffect(() => {
    if (availableDates.length > 0) {
      const exists = availableDates.some(d => d.dateISO === selectedDateISO);
      if (!selectedDateISO || !exists) {
        setSelectedDateISO(availableDates[0].dateISO);
      }
    }
    if (availableYearMonths.length > 0) {
      const exists = availableYearMonths.some(m => m.yearMonth === selectedYearMonth);
      if (!selectedYearMonth || !exists) {
        setSelectedYearMonth(availableYearMonths[0].yearMonth);
      }
    }
  }, [processedData]);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} flex flex-col font-sans transition-colors duration-200`}>
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        onUploadClick={() => setWorkbookData(null)}
        onReset={handleResetApp}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        sheetNames={sheetNames}
        currentSheet={currentSheet}
        onSheetChange={(s) => {
          setIsAllSheetsMode(false);
          setCurrentSheet(s);
        }}
        isAllSheetsMode={isAllSheetsMode}
        onAnalyzeAllSheets={() => setIsAllSheetsMode(true)}
        onOpenAIAnalyst={() => setIsAIModalOpen(true)}
      />

      <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full">
        {!workbookData ? (
          <FileUpload
            onFileUpload={handleFileUpload}
            onSelectSample={handleSelectSample}
            error={error}
            setError={setError}
          />
        ) : (
          <div>
            {activeTab === 'everyday' && (
              <EverydayView
                data={processedData}
                selectedDateISO={selectedDateISO || availableDates[0]?.dateISO}
                onDateChange={(d) => setSelectedDateISO(d)}
                availableDates={availableDates}
              />
            )}

            {activeTab === 'monthly' && (
              <MonthlyView
                data={processedData}
                selectedYearMonth={selectedYearMonth || availableYearMonths[0]?.yearMonth}
                onMonthChange={(m) => setSelectedYearMonth(m)}
                availableYearMonths={availableYearMonths}
              />
            )}

            {activeTab === 'yearly' && (
              <YearlyView data={processedData} />
            )}
          </div>
        )}
      </main>

      <AIAnalystModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        data={processedData}
      />
    </div>
  );
}
