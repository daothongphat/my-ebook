import React from 'react';
import { BookMetadata } from '../types';

interface MetadataFormProps {
  metadata: BookMetadata;
  onChange: (metadata: BookMetadata) => void;
}

export default function MetadataForm({ metadata, onChange }: MetadataFormProps) {
  const handleChange = (field: keyof BookMetadata, value: any) => {
    onChange({
      ...metadata,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Book Metadata</h2>

      <div>
        <label className="block text-sm font-medium mb-2">Book Title *</label>
        <input
          type="text"
          value={metadata.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Enter book title"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Author *</label>
        <input
          type="text"
          value={metadata.author}
          onChange={(e) => handleChange('author', e.target.value)}
          placeholder="Enter author name"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description</label>
        <textarea
          value={metadata.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Enter book description"
          rows={4}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Language</label>
        <select
          value={metadata.language}
          onChange={(e) => handleChange('language', e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="vi">Vietnamese</option>
          <option value="en">English</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Logo/Cover Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (event) => {
                handleChange('logo', event.target?.result);
              };
              reader.readAsDataURL(file);
            }
          }}
          className="w-full px-4 py-2 border rounded-lg"
        />
        {metadata.logo && (
          <img
            src={metadata.logo}
            alt="Logo preview"
            className="mt-2 h-32 object-cover rounded-lg"
          />
        )}
      </div>
    </div>
  );
}
