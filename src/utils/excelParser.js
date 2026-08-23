import * as XLSX from 'xlsx';

/**
 * Advanced Matrix Grid Parser (Horizontal Calendar Sheet Parser)
 * Reads matrix monthly sheets where dates run horizontally (01-01-2026 ... 31-01-2026)
 */
export const parseMatrixSheetToStandardRows = (worksheet) => {
  const jsonMatrix = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "" });
  if (!jsonMatrix || jsonMatrix.length === 0) return null;

  const normalizedRows = [];
  
  for (let r = 0; r < jsonMatrix.length; r++) {
    const row = jsonMatrix[r];
    if (!row || row.length === 0) continue;

    let isDateRow = false;
    let labelColIdx = -1;

    for (let c = 0; c < Math.min(row.length, 5); c++) {
      const cellVal = String(row[c] || '').trim().toLowerCase();
      if (cellVal === 'date' || cellVal === 'dates') {
        isDateRow = true;
        labelColIdx = c;
        break;
      }
    }

    if (isDateRow) {
      const dateRow = row;
      const dayRow = jsonMatrix[r + 1] || [];

      // Collect category rows (phone, google, gr&one, exp, Lu+Di, Lunch, Dinner etc.)
      const categoryRows = [];
      for (let subR = r + 2; subR < Math.min(r + 12, jsonMatrix.length); subR++) {
        const subRow = jsonMatrix[subR];
        if (!subRow) continue;
        
        const label = String(subRow[labelColIdx] || '').trim();
        const lowerLabel = label.toLowerCase();
        
        if (label && lowerLabel !== 'date' && lowerLabel !== 'day' && lowerLabel !== 'total' && !lowerLabel.includes('total')) {
          categoryRows.push({ label, rowData: subRow });
        } else if (lowerLabel === 'date') {
          break;
        }
      }

      // Iterate across columns starting after labelColIdx
      for (let c = labelColIdx + 1; c < dateRow.length; c++) {
        const cellDate = dateRow[c];
        if (!cellDate || cellDate === 0 || String(cellDate).toLowerCase().includes('total')) continue;

        let parsedDate = null;
        if (cellDate instanceof Date && !isNaN(cellDate)) {
          parsedDate = cellDate;
        } else if (typeof cellDate === 'string' && cellDate.trim()) {
          const parts = cellDate.trim().split(/[-/.]/);
          if (parts.length === 3) {
            let day, month, year;
            if (parts[0].length === 4) {
              year = parseInt(parts[0], 10);
              month = parseInt(parts[1], 10) - 1;
              day = parseInt(parts[2], 10);
            } else {
              day = parseInt(parts[0], 10);
              month = parseInt(parts[1], 10) - 1;
              year = parseInt(parts[2], 10);
            }
            parsedDate = new Date(year, month, day, 12, 0, 0);
          }
          if (!parsedDate || isNaN(parsedDate.getTime())) {
            const d = new Date(cellDate);
            if (!isNaN(d.getTime())) parsedDate = d;
          }
        } else if (typeof cellDate === 'number' && cellDate > 40000) {
          parsedDate = new Date((cellDate - (25567 + 2)) * 86400 * 1000);
        }

        if (!parsedDate || isNaN(parsedDate.getTime())) continue;

        const rowDataObj = {
          Date: parsedDate,
          Day: dayRow[c] || ""
        };

        let dayTotalAmount = 0;
        categoryRows.forEach(cat => {
          let val = 0;
          const rawCell = cat.rowData[c];
          if (typeof rawCell === 'number') {
            val = rawCell;
          } else if (typeof rawCell === 'string') {
            val = parseFloat(rawCell.replace(/[^0-9.-]+/g, "")) || 0;
          }

          if (val > 0) {
            rowDataObj[cat.label] = val;
            dayTotalAmount += val;
          }
        });

        if (dayTotalAmount > 0 || Object.keys(rowDataObj).length > 2) {
          rowDataObj["Amount"] = dayTotalAmount;
          normalizedRows.push(rowDataObj);
        }
      }
    }
  }

  return normalizedRows.length > 0 ? normalizedRows : null;
};

/**
 * Universal Excel Parser & Column Detection Engine
 */
export const parseExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });

        if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
          throw new Error("Workbook contains no readable sheets.");
        }

        const sheetsData = {};
        let totalRowsFound = 0;

        workbook.SheetNames.forEach((sheetName) => {
          const worksheet = workbook.Sheets[sheetName];
          
          const matrixRows = parseMatrixSheetToStandardRows(worksheet);
          
          if (matrixRows && matrixRows.length > 0) {
            sheetsData[sheetName] = matrixRows;
            totalRowsFound += matrixRows.length;
          } else {
            const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
            if (rawRows.length > 0) {
              sheetsData[sheetName] = rawRows;
              totalRowsFound += rawRows.length;
            }
          }
        });

        if (totalRowsFound === 0) {
          throw new Error("We couldn't identify a usable data table in this file.");
        }

        resolve({
          sheetNames: Object.keys(sheetsData),
          sheetsData,
          workbook
        });
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = (err) => reject(new Error("Failed to read file from disk."));
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Normalizes rows into standardized structure with smart Lu+Di de-duplication
 */
export const processRowsForDashboard = (rows) => {
  if (!rows || rows.length === 0) return { processed: [], columns: [] };

  const sampleRow = rows[0];
  const columns = Object.keys(sampleRow);

  const dateCol = columns.find(c => /date|day|time|created/i.test(c));
  const categoryCol = columns.find(c => /category|cat|type|particulars|item|description|notes/i.test(c));
  const amountCol = columns.find(c => /^(exp|expense|amount|total|cost|price|spend)$/i.test(c));

  const processed = [];

  rows.forEach((row, idx) => {
    let rawDate = dateCol ? row[dateCol] : null;
    let parsedDate = null;

    if (rawDate instanceof Date && !isNaN(rawDate)) {
      parsedDate = rawDate;
    } else if (typeof rawDate === 'string' && rawDate.trim()) {
      const d = new Date(rawDate);
      if (!isNaN(d.getTime())) parsedDate = d;
    } else if (typeof rawDate === 'number') {
      parsedDate = new Date((rawDate - (25567 + 2)) * 86400 * 1000);
    }

    if (!parsedDate) {
      parsedDate = new Date(2026, 0, (idx % 30) + 1);
    }

    const year = parsedDate.getFullYear();
    const monthIndex = parsedDate.getMonth();
    const dayNum = parsedDate.getDate();

    const monthShortNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthFullNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    const monthName = monthShortNames[monthIndex];
    const monthFullName = monthFullNames[monthIndex];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayName = dayNames[parsedDate.getDay()];
    
    const formattedDateStr = `${String(dayNum).padStart(2, '0')} ${monthName} ${year}`;
    const dateISO = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;

    const breakdown = {};
    let totalSpend = 0;

    // Standardize category keys (phone, google, gr&one, exp, lunch, dinner, Lu+Di)
    Object.keys(row).forEach(k => {
      if (k === 'Date' || k === 'Day' || k === 'Amount') return;

      const val = parseFloat(row[k]);
      if (!isNaN(val) && val > 0) {
        breakdown[k] = val;
        totalSpend += val;
      }
    });

    if (totalSpend === 0 && row.Amount) {
      totalSpend = parseFloat(row.Amount) || 0;
    }

    // Smart Lu+Di handling: if Lunch or Dinner missing but Lu+Di present
    let lunchVal = breakdown['Lunch'] || breakdown['lunch'] || 0;
    let dinnerVal = breakdown['Dinner'] || breakdown['dinner'] || 0;
    let luDiVal = breakdown['Lu+Di'] || breakdown['lu+di'] || breakdown['ludi'] || 0;

    // Calculate De-duplicated Meal Total
    let mealTotal = 0;
    if (luDiVal > 0) {
      mealTotal = luDiVal; // If Lu+Di present, use it as primary meal total without adding lunch/dinner again
      if (lunchVal === 0) lunchVal = Math.round(luDiVal / 2);
      if (dinnerVal === 0) dinnerVal = Math.round(luDiVal / 2);
    } else {
      mealTotal = lunchVal + dinnerVal;
    }

    processed.push({
      id: idx + 1,
      date: formattedDateStr,
      dateISO,
      dayName,
      timestamp: parsedDate.getTime(),
      amount: totalSpend,
      month: monthName,
      monthFullName,
      year,
      yearMonth: `${year}-${String(monthIndex + 1).padStart(2, '0')}`,
      breakdown,
      mealTotal,
      lunchVal,
      dinnerVal,
      luDiVal,
      rawRow: row
    });
  });

  return {
    processed,
    columns
  };
};
