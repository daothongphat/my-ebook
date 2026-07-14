import React, { useState } from 'react';
import { Chapter } from '../types';
import { parseMarkdownChapters, parseDocxFile } from '../lib/bookUtils';

interface ChapterInputProps {
  chapters: Chapter[];
  onChaptersChange: (chapters: Chapter[]) => void;
}

export default function ChapterInput({ chapters, onChaptersChange }: ChapterInputProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const addChapter = () => {
    const newChapter: Chapter = {
      id: `chapter-${Date.now()}`,
      title: `Chapter ${chapters.length + 1}`,
      content: '',
      order: chapters.length + 1,
    };
    onChaptersChange([...chapters, newChapter]);
  };

  const updateChapter = (id: string, updates: Partial<Chapter>) => {
    onChaptersChange(
      chapters.map((ch) => (ch.id === id ? { ...ch, ...updates } : ch))
    );
  };

  const deleteChapter = (id: string) => {
    onChaptersChange(chapters.filter((ch) => ch.id !== id));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      let text = '';

      if (file.type === 'text/plain') {
        text = await file.text();
      } else if (
        file.type ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ) {
        text = await parseDocxFile(file);
      } else {
        alert('Unsupported file type. Please use TXT or DOCX.');
        return;
      }

      const parsedChapters = parseMarkdownChapters(text);
      if (parsedChapters.length > 0) {
        onChaptersChange([...chapters, ...parsedChapters]);
      }
    } catch (error) {
      console.error('Error parsing file:', error);
      alert('Error parsing file');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Chapters</h2>

      <div className="flex gap-2">
        <button
          onClick={addChapter}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Add Chapter
        </button>
        <label className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer">
          📤 Upload File
          <input
            type="file"
            accept=".txt,.docx"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="space-y-4">
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-start mb-3">
              <input
                type="text"
                value={chapter.title}
                onChange={(e) => updateChapter(chapter.id, { title: e.target.value })}
                className="flex-1 text-lg font-semibold px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Chapter title"
              />
              <button
                onClick={() => deleteChapter(chapter.id)}
                className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>

            <textarea
              value={chapter.content}
              onChange={(e) => updateChapter(chapter.id, { content: e.target.value })}
              placeholder="Chapter content (supports Markdown)"
              rows={6}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            />
          </div>
        ))}
      </div>

      {chapters.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-gray-500">No chapters yet. Add one to get started!</p>
        </div>
      )}
    </div>
  );
}
