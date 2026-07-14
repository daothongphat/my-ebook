import React, { useState, useRef } from 'react';
import { BookData } from './types';
import MetadataForm from './components/MetadataForm';
import ChapterInput from './components/ChapterInput';
import BookPreview from './components/BookPreview';
import ExportPanel from './components/ExportPanel';

type Step = 'metadata-chapters' | 'preview' | 'export';

const initialBookData: BookData = {
  metadata: {
    title: '',
    author: '',
    description: '',
    language: 'vi',
  },
  chapters: [],
};

export default function App() {
  const [step, setStep] = useState<Step>('metadata-chapters');
  const [book, setBook] = useState<BookData>(initialBookData);
  const bookContentRef = useRef<HTMLDivElement>(null);

  const handleReset = () => {
    setBook(initialBookData);
    setStep('metadata-chapters');
  };

  const canProceedToPreview =
    book.metadata.title.trim() &&
    book.metadata.author.trim() &&
    book.chapters.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">📚 eBook Builder</h1>
            <p className="text-sm text-gray-600">Create professional eBooks easily</p>
          </div>
          <button
            onClick={handleReset}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            🔄 Reset
          </button>
        </div>
      </header>

      {/* Steps Indicator */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div
              className={`flex-1 text-center pb-2 cursor-pointer transition ${
                step === 'metadata-chapters'
                  ? 'border-b-4 border-blue-600 font-bold text-blue-600'
                  : 'text-gray-600'
              }`}
              onClick={() => setStep('metadata-chapters')}
            >
              Step 1: Content
            </div>
            <div
              className={`flex-1 text-center pb-2 cursor-pointer transition ${
                step === 'preview'
                  ? 'border-b-4 border-blue-600 font-bold text-blue-600'
                  : canProceedToPreview
                  ? 'text-gray-600'
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              onClick={() => canProceedToPreview && setStep('preview')}
            >
              Step 2: Preview
            </div>
            <div
              className={`flex-1 text-center pb-2 cursor-pointer transition ${
                step === 'export'
                  ? 'border-b-4 border-blue-600 font-bold text-blue-600'
                  : canProceedToPreview
                  ? 'text-gray-600'
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              onClick={() => canProceedToPreview && setStep('export')}
            >
              Step 3: Export
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {step === 'metadata-chapters' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 animate-slide-in">
              <MetadataForm
                metadata={book.metadata}
                onChange={(metadata) => setBook({ ...book, metadata })}
              />
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 animate-slide-in">
              <ChapterInput
                chapters={book.chapters}
                onChaptersChange={(chapters) => setBook({ ...book, chapters })}
              />
            </div>
          </div>
        )}

        {step === 'preview' && (
          <div className="animate-slide-in">
            <div ref={bookContentRef} className="mb-8">
              <BookPreview book={book} />
            </div>
            <div className="flex gap-4 justify-center mb-8">
              <button
                onClick={() => setStep('metadata-chapters')}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep('export')}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Next: Export →
              </button>
            </div>
          </div>
        )}

        {step === 'export' && (
          <div className="animate-slide-in">
            <ExportPanel
              book={book}
              bookContent={
                bookContentRef.current ||
                document.querySelector('.prose') ||
                null
              }
            />
            <div className="flex gap-4 justify-center mt-8">
              <button
                onClick={() => setStep('preview')}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                ← Back
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>Made with ❤️ by eBook Builder | All data is processed locally</p>
        </div>
      </footer>
    </div>
  );
}
