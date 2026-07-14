# BookForge - eBook Creator

🚀 Công cụ xuất bản sách chuyên nghiệp với React + TypeScript + Tailwind CSS

## 🎯 Tính Năng

### 1️⃣ Bước 1: Thông Tin Sách
- Nhập tiêu đề sách và tên tác giả
- Tải logo và ảnh bìa
- Viết mô tả sách
- Giới thiệu tác giả

### 2️⃣ Bước 2: Nội Dung Chương
- Thêm chương mới hoặc tải file (.md, .docx)
- Chỉnh sửa nội dung chương
- **Dịch Việt → Anh** bằng Google Translate API
- Sắp xếp lại thứ tự chương

### 3️⃣ Bước 3: Xem Trước
- Xem trước sách với định dạng cuối cùng
- Tùy chỉnh kích thước font
- Kiểm tra bố cục trước khi xuất

### 4️⃣ Bước 4: Xuất File
- **Xuất PDF** - Với tùy chọn kích thước trang (A4, Letter, A5)
- **Xuất HTML** - Để đọc trên web
- **Xuất JSON** - Lưu cấu trúc sách
- Tùy chọn: Bao gồm mục lục, tiểu sử tác giả, số trang

## 📦 Công Nghệ

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + @tailwindcss/typography
- **State Management**: Zustand
- **File Parsing**: Mammoth (DOCX), Marked (Markdown)
- **PDF Export**: html2pdf.js
- **Translation**: Google Translate API via Supabase Edge Functions
- **Build Tool**: Vite

## 🚀 Cài Đặt

### Prerequisites
- Node.js 16+
- npm hoặc yarn

### Bước 1: Clone Repository
```bash
git clone https://github.com/daothongphat/my-ebook.git
cd my-ebook
```

### Bước 2: Cài Đặt Dependencies
```bash
npm install
```

### Bước 3: Cấu Hình Environment (Tùy Chọn)
Tạo file `.env.local` để sử dụng Google Translate API:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_GOOGLE_TRANSLATE_API_KEY=your_api_key
```

### Bước 4: Chạy Development Server
```bash
npm run dev
```

Ứng dụng sẽ mở tại `http://localhost:3000`

## 📖 Cách Sử Dụng

### Tạo Sách Mới

1. **Nhập Thông Tin**
   - Điền tiêu đề sách, tên tác giả
   - Tải logo và ảnh bìa (tùy chọn)
   - Viết mô tả và tiểu sử tác giả

2. **Thêm Nội Dung**
   - Tạo chương mới hoặc tải file
   - Hỗ trợ định dạng: `.md` (Markdown) và `.docx` (Word)
   - Chỉnh sửa nội dung trong editor
   - Dịch nội dung sang tiếng Anh (nếu cần)

3. **Xem Trước**
   - Kiểm tra giao diện sách
   - Điều chỉnh kích thước font

4. **Xuất File**
   - Chọn định dạng (PDF, HTML, JSON)
   - Cấu hình tùy chọn xuất
   - Tải file xuống

## 📂 Cấu Trúc Thư Mục

```
src/
├── components/
│   ├── MetadataForm.tsx      # Thông tin sách
│   ├── ChapterInput.tsx      # Nội dung chương
│   ├── BookPreview.tsx       # Xem trước
│   └── ExportPanel.tsx       # Xuất file
├── lib/
│   └── bookUtils.ts          # Utility functions
├── App.tsx                   # Main app
├── types.ts                  # TypeScript interfaces
├── store.ts                  # Zustand store
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## 🔧 Build

```bash
npm run build
```

Output: `dist/` folder

## 📝 Format Hỗ Trợ

### Input
- **Markdown (.md)**: Hỗ trợ tiêu đề h1-h6, đoạn văn, danh sách, code blocks
- **Word (.docx)**: Được chuyển đổi tự động

### Output
- **PDF**: A4, Letter, A5 sizes
- **HTML**: Tự chứa, có thể mở bằng browser
- **JSON**: Cấu trúc sách dạng JSON

## 🌍 Dịch Tự Động

### Cấu hình Google Translate

1. Tạo tài khoản Google Cloud
2. Enable Google Translate API
3. Tạo API key
4. Cấu hình trong Supabase Edge Function hoặc `.env.local`

## 🎨 Tùy Chỉnh Giao Diện

### Thay đổi màu sắc
Chỉnh sửa `tailwind.config.js`:
```js
colors: {
  primary: '#your-color',
}
```

### Thay đổi font
Chỉnh sửa `src/index.css`:
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

## 🐛 Troubleshooting

### PDF export không hoạt động
- Đảm bảo `html2pdf.js` được load từ CDN
- Thêm vào `index.html`:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
```

### Translation không hoạt động
- Kiểm tra Google Translate API key
- Đảm bảo Supabase Edge Function được deploy

### File upload không hoạt động
- Kiểm tra browser console
- Đảm bảo file size < 10MB

## 📄 License

MIT License - Xem LICENSE file

## 👨‍💻 Author

**Đạo Thông Phát** - [GitHub](https://github.com/daothongphat)

## 🤝 Đóng Góp

Chào mừng pull requests! 🎉

## 📞 Liên Hệ

Có vấn đề? Mở GitHub Issue hoặc liên hệ trực tiếp.

## 🙏 Cảm Ơn

Cảm ơn các thư viện và framework mã nguồn mở!

---

**Happy Writing! 📚✨**
