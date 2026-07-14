# 📚 eBook Builder

A modern web app for creating professional eBooks. Build beautiful books with Markdown support, convert to PDF, and export in multiple formats.

## Features

✨ **Easy to Use**
- 3-step wizard: Content → Preview → Export
- Drag-and-drop file upload
- Support for Markdown formatting

📝 **Rich Content**
- Add multiple chapters
- Upload DOCX/TXT files
- Auto-parse and format content

📊 **Export Formats**
- PDF (best for printing)
- HTML (editable)
- Print-ready preview

🌍 **Multilingual**
- Support for Vietnamese & English
- Easy to extend for other languages

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/daothongphat/my-ebook.git
cd my-ebook

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates a `dist` folder ready to deploy.

## Usage

1. **Step 1: Content**
   - Fill in book metadata (title, author, description)
   - Add chapters by typing or uploading files
   - Support for DOCX and TXT formats

2. **Step 2: Preview**
   - See how your book looks
   - Make final edits if needed

3. **Step 3: Export**
   - Export to PDF
   - Export to HTML
   - Print preview

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Then point your domain `daothongphat.io.vn` to Vercel:
1. Go to Vercel dashboard
2. Select your project
3. Add custom domain
4. Update DNS records (follow Vercel's guide)

### Deploy to Other Platforms

```bash
# Build the project
npm run build

# Upload the `dist` folder to:
# - Netlify
# - GitHub Pages
# - Any static hosting
```

## Project Structure

```
src/
├── App.tsx                 # Main app
├── types.ts               # TypeScript interfaces
├── index.css              # Styles with Tailwind
├── lib/
│   └── bookUtils.ts       # Utility functions
└── components/
    ├── MetadataForm.tsx   # Book info form
    ├── ChapterInput.tsx   # Chapter management
    ├── BookPreview.tsx    # Preview view
    └── ExportPanel.tsx    # Export options
```

## Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Marked** - Markdown parsing
- **Mammoth** - DOCX parsing
- **html2pdf.js** - PDF export

## Roadmap

- [ ] Cloud storage integration
- [ ] Collaboration features
- [ ] Template library
- [ ] Custom fonts
- [ ] More export formats (EPUB, Mobi)
- [ ] Translation API integration

## Contributing

Pull requests are welcome! For major changes, please open an issue first.

## License

MIT License - feel free to use this project for personal or commercial use.

## Support

For issues and questions, please create an issue on GitHub.

---

Made with ❤️ by eBook Builder
