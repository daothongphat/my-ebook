import React, { useMemo } from 'react';
import { BookData } from '../types';
import { markdownToHtml } from '../lib/bookUtils';

interface BookPreviewProps {
  book: BookData;
}

export default function BookPreview({ book }: BookPreviewProps) {
  const [htmlContent, setHtmlContent] = React.useState<{ [key: string]: string }>({});

  useMemo(async () => {
    const content: { [key: string]: string } = {};
    for (const chapter of book.chapters) {
      content[chapter.id] = await markdownToHtml(chapter.content);
    }
    setHtmlContent(content);
  }, [book.chapters]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      {/* Cover */}
      <div className="text-center mb-12 pb-8 border-b">
        {book.metadata.logo && (
          <img
            src={book.metadata.logo}
            alt="Book cover"
            className="h-48 mx-auto mb-6 object-cover rounded-lg shadow"
          />
        )}
        <h1 className="text-5xl font-bold mb-4">{book.metadata.title}</h1>
        <p className="text-xl text-gray-600 mb-2">by {book.metadata.author}</p>
        {book.metadata.description && (
          <p className="text-gray-500 max-w-2xl mx-auto">{book.metadata.description}</p>
        )}
      </div>

      {/* Table of Contents */}
      <div className="mb-12 pb-8 border-b">
        <h2 className="text-2xl font-bold mb-4">Table of Contents</h2>
        <ol className="space-y-2">
          {book.chapters.map((chapter, idx) => (
            <li key={chapter.id} className="text-gray-700">
              {idx + 1}. {chapter.title}
            </li>
          ))}
        </ol>
      </div>

      {/* Chapters */}
      <div className="prose prose-lg">
        {book.chapters.map((chapter) => (
          <div key={chapter.id} className="mb-12 pb-8 border-b">
            <h2 className="text-3xl font-bold mb-4">{chapter.title}</h2>
            <div
              dangerouslySetInnerHTML={{ __html: htmlContent[chapter.id] || chapter.content }}
              className="text-gray-700 leading-relaxed"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
