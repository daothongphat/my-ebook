export interface BookMetadata {
  title: string;
  author: string;
  description: string;
  logo?: string;
  coverImage?: string;
  language: 'vi' | 'en';
}

export interface Chapter {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface BookData {
  metadata: BookMetadata;
  chapters: Chapter[];
}

export interface TranslationResult {
  originalText: string;
  translatedText: string;
  language: 'en' | 'vi';
}
