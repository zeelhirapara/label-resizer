# PDF Cropper - Free Online PDF Cropping Tool

A modern, minimal React-based web application for cropping PDF files. All processing happens client-side in your browser for maximum privacy and security.

## ✨ Features

- **📄 PDF Upload**: Drag & drop or browse to upload multiple PDF files
- **✂️ Visual Cropping**: Click and drag to select crop areas on each page
- **🔄 Multi-File Support**: Process multiple PDFs in one session
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **🔒 100% Secure**: All processing happens in your browser - files never leave your device
- **⚡ Fast & Free**: No registration, no limits, completely free to use
- **💾 Instant Download**: Cropped PDFs download automatically

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pdf-cropper-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🛠️ Built With

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **PDF.js** - PDF rendering
- **PDF-lib** - PDF manipulation and cropping
- **CSS3** - Styling with modern features

## 📖 How to Use

1. **Upload Files**: Drag and drop PDF files or click to browse
2. **Select Crop Area**: Click and drag on each page to draw a rectangle around the area you want to keep
3. **Process**: Click "Crop & Download All" to process your files
4. **Download**: Each cropped PDF will download automatically

## 🎯 Key Features Explained

### Client-Side Processing
All PDF operations are performed entirely in your browser using JavaScript. Your files are never uploaded to any server, ensuring complete privacy.

### Multiple File Support
Upload and process multiple PDF files in a single session. Each file can have different crop areas for each page.

### Visual Cropping Interface
Intuitive click-and-drag interface to select exactly what you want to keep. See your crop area in real-time with a red overlay.

### Page-by-Page Cropping
Each page can have its own crop area. Pages without a crop area remain unchanged.

## 🏗️ Project Structure

```
pdf-cropper-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── FileUpload.jsx
│   │   ├── FileUpload.css
│   │   ├── PDFEditor.jsx
│   │   ├── PDFEditor.css
│   │   ├── HowToUse.jsx
│   │   ├── HowToUse.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💡 Tips

- For best results, use high-quality PDF files
- Larger files may take longer to process
- Make sure your crop area is at least 10x10 pixels
- You can crop different areas on different pages of the same PDF

## 🐛 Troubleshooting

**PDF not loading?**
- Make sure the file is a valid PDF
- Try a smaller file size
- Check browser console for errors

**Crop not working?**
- Make sure you're drawing a rectangle (click, hold, and drag)
- The crop area must be at least 10x10 pixels
- Try refreshing the page

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using React and modern web technologies
