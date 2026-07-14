import { useState } from 'react';
import { Download, Settings } from 'lucide-react';
import { useBookStore } from '../store';
import { generateBookHtml, exportToPdf, exportToHtml, exportToJson } from '../lib/bookUtils';

export function ExportPanel() {
  const { book, exportOptions, updateExportOptions } = useBookStore();
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<'pdf' | 'html' | 'json'>('pdf');

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const filename = book.metadata.title || 'my-ebook';
      const html = await generateBookHtml(book.metadata, book.chapters, exportOptions);

      switch (exportFormat) {
        case 'pdf':
          await exportToPdf(html, filename, exportOptions);
          break;
        case 'html':
          exportToHtml(html, filename);
          break;
        case 'json':
          exportToJson(book, filename);
          break;
      }
    } catch (error) {
      console.error('Export error:', error);
      alert('Lỗi khi xuất file');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Download className="w-8 h-8" />
        Xuất File
      </h2>

      <div className="space-y-6">
        {/* Export Format */}
        <div>
          <label className="block text-sm font-semibold mb-3">Định Dạng Xuất</label>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: 'pdf' as const, label: 'PDF' },
              { value: 'html' as const, label: 'HTML' },
              { value: 'json' as const, label: 'JSON' },
            ].map((format) => (
              <button
                key={format.value}
                onClick={() => setExportFormat(format.value)}
                className={`p-3 rounded-lg font-semibold transition ${
                  exportFormat === format.value
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {format.label}
              </button>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="p-4 bg-gray-50 rounded-lg space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Tùy Chọn Xuất
          </h3>

          {/* Table of Contents */}
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={exportOptions.includeTableOfContents}
              onChange={(e) =>
                updateExportOptions({ includeTableOfContents: e.target.checked })
              }
              className="w-4 h-4"
            />
            <span>Bao gồm Mục Lục</span>
          </label>

          {/* Author Bio */}
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={exportOptions.includeAuthorBio}
              onChange={(e) =>
                updateExportOptions({ includeAuthorBio: e.target.checked })
              }
              className="w-4 h-4"
            />
            <span>Bao gồm Tiểu Sử Tác Giả</span>
          </label>

          {/* Page Numbers */}
          {exportFormat === 'pdf' && (
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={exportOptions.includePageNumbers}
                onChange={(e) =>
                  updateExportOptions({ includePageNumbers: e.target.checked })
                }
                className="w-4 h-4"
              />
              <span>Bao gồm Số Trang</span>
            </label>
          )}

          {/* Font Size */}
          <div>
            <label className="block text-sm font-semibold mb-2">Kích Thước Font</label>
            <select
              value={exportOptions.fontSize}
              onChange={(e) =>
                updateExportOptions({
                  fontSize: e.target.value as 'small' | 'medium' | 'large',
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="small">Nhỏ (12px)</option>
              <option value="medium">Vừa (16px)</option>
              <option value="large">Lớn (20px)</option>
            </select>
          </div>

          {/* Page Size */}
          {exportFormat === 'pdf' && (
            <div>
              <label className="block text-sm font-semibold mb-2">Kích Thước Trang</label>
              <select
                value={exportOptions.pageSize}
                onChange={(e) =>
                  updateExportOptions({
                    pageSize: e.target.value as 'a4' | 'letter' | 'a5',
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
                <option value="a5">A5</option>
              </select>
            </div>
          )}
        </div>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting || book.chapters.length === 0}
          className="w-full py-3 px-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 disabled:bg-gray-400 flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          {isExporting ? 'Đang Xuất...' : `Xuất ${exportFormat.toUpperCase()}`}
        </button>
      </div>

      {/* Validation */}
      {book.chapters.length === 0 && (
        <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
          ⚠️ Vui lòng thêm ít nhất một chương trước khi xuất.
        </div>
      )}
    </div>
  );
}
