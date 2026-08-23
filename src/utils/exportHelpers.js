import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';

/**
 * Export specific HTML element as PNG image
 */
export const exportElementAsPNG = async (elementId, filename = 'dashboard.png') => {
  const element = document.getElementById(elementId);
  if (!element) return alert("Target element not found for export.");

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#030712'
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    console.error("Export PNG Error:", err);
    alert("Failed to export image: " + err.message);
  }
};

/**
 * Export dashboard layout as PDF document
 */
export const exportDashboardAsPDF = async (elementId, filename = 'excel-analytics-report.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) return alert("Target element not found for PDF export.");

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#030712'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(filename);
  } catch (err) {
    console.error("Export PDF Error:", err);
    alert("Failed to export PDF: " + err.message);
  }
};

/**
 * Export filtered data array back into clean Excel .xlsx file
 */
export const exportDataToExcel = (data, filename = 'processed_excel_data.xlsx') => {
  if (!data || data.length === 0) return alert("No data available to export.");

  try {
    const exportRows = data.map(item => ({
      Date: item.date,
      Category: item.category,
      Amount: item.amount,
      Month: item.month,
      ...item.breakdown
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Filtered Analytics");

    XLSX.writeFile(workbook, filename);
  } catch (err) {
    console.error("Export Excel Error:", err);
    alert("Failed to export Excel file: " + err.message);
  }
};
