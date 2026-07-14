import { marked } from 'marked';
import mammoth from 'mammoth';
import { Chapter } from '../types';

/**
 * Parse Markdown content into chapters
 */
export function parseMarkdownChapters(markdown: string): Chapter[] {
  const chapters: Chapter[] = [];
  const lines = markdown.split('\n');
  let currentChapter: Partial<Chapter> | null = null;
  let contentLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith('# ')) {
      // Save previous chapter
      if (currentChapter) {
        chapters.push({
          id: `chapter-${chapters.length + 1}`,
          title: currentChapter.title || `Chapter ${chapters.length + 1}`,
          content: contentLines.join('\n').trim(),
          order: chapters.length + 1,
        });
        contentLines = [];
      }

      // Start new chapter
      currentChapter = {
        title: line.replace(/^# /, '').trim(),
      };
    } else if (currentChapter) {
      contentLines.push(line);
    }
  }

  // Save last chapter
  if (currentChapter) {
    chapters.push({
      id: `chapter-${chapters.length + 1}`,
      title: currentChapter.title || `Chapter ${chapters.length + 1}`,
      content: contentLines.join('\n').trim(),
      order: chapters.length + 1,
    });
  }

  return chapters;
}

/**
 * Parse DOCX file to text
 */
export async function parseDocxFile(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

/**
 * Parse PDF file to text (basic)
 */
export async function parsePdfFile(file: File): Promise<string> {
  // This is a simplified version. For production, use pdfjs-dist
  return `[PDF file: ${file.name}]\n\nPlease upload as DOCX or TXT for better parsing.`;
}

/**
 * Convert Markdown to HTML
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  return await marked(markdown);
}

/**
 * Sanitize filename
 */
export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[^a-z0-9]+/gi, '-')
    .toLowerCase()
    .replace(/^-+|-+$/g, '');
}

/**
 * Generate book filename
 */
export function generateBookFilename(title: string, format: 'pdf' | 'html' = 'pdf'): string {
  const sanitized = sanitizeFilename(title);
  const timestamp = new Date().toISOString().split('T')[0];
  return `${sanitized}-${timestamp}.${format}`;
}

/**
 * Validate book data
 */
export function validateBookData(metadata: any, chapters: Chapter[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!metadata.title?.trim()) {
    errors.push('Book title is required');
  }

  if (!metadata.author?.trim()) {
    errors.push('Author name is required');
  }

  if (chapters.length === 0) {
    errors.push('At least one chapter is required');
  }

  chapters.forEach((ch, idx) => {
    if (!ch.title?.trim()) {
      errors.push(`Chapter ${idx + 1}: title is required`);
    }
    if (!ch.content?.trim()) {
      errors.push(`Chapter ${idx + 1}: content is required`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}
