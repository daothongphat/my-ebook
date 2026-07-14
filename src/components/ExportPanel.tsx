import React, { useState } from 'react';
import { BookData } from '../types';
import { generateBookFilename } from '../lib/bookUtils';
import html2pdf from 'html2pdf.js';

interface ExportPanelProps {
  book: BookData;
  bookContent: HTMLElement | null;
}

export default function ExportPanel({ book, bookContent }: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false);

  const exportPdf = async () => {
    if (!bookContent) {
      alert('Book content not found');
      return;
    }

    setIsExporting(true);
    try {
      const filename = generateBookFilename(book.metadata.title, 'pdf');

      const opt = {
        margin: 10,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
      };

      html2pdf().set(opt).from(bookContent).save();
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Error exporting PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const exportHtml = () => {
    if (!bookContent) {
      alert('Book content not found');
      return;
    }

    const filename = generateBookFilename(book.metadata.title, 'html');
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/html;charset=utf-8,' + encodeURIComponent(bookContent.outerHTML)
    );
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const printBook = () => {
    if (!bookContent) {
      alert('Book content not found');
      return;
    }

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(bookContent.outerHTML);
      printWindow.document.close();
      setTimeout(() => printWindow.print(), 250);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Export Book</h2>

      <div className="space-y-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold mb-2">📚 {book.metadata.title}</h3>
          <p className="text-sm text-gray-600">by {book.metadata.author}</p>
          <p className="text-sm text-gray-600 mt-1">
            {book.chapters.length} chapter{book.chapters.length !== 1 ? 's' : ''}
          </p>
        </div>

        <button
          onClick={exportPdf}
          disabled={isExporting}
          className="w-full px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition"
        >
          {isExporting ? 'Exporting...' : '📄 Export to PDF'}
        </button>

        <button
          onClick={exportHtml}
          className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          💾 Export to HTML
        </button>

        <button
          onClick={printBook}
          className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
        >
          🖨️ Print Book
        </button>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
        <p className="font-semibold mb-2">💡 Tips:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>PDF format is best for sharing and printing</li>
          <li>HTML format allows further editing</li>
          <li>Print preview lets you check before printing</li>
        </ul>
      </div>
    </div>
  );
}
