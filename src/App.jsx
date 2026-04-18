import { useState } from 'react'
import Header from './components/Header'
import FileUpload from './components/FileUpload'
import PDFEditor from './components/PDFEditor'
import HowToUse from './components/HowToUse'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [files, setFiles] = useState([])
  const [currentFileIndex, setCurrentFileIndex] = useState(0)

  const handleFilesAdded = (newFiles) => {
    const pdfFiles = Array.from(newFiles).filter(
      file => file.type === 'application/pdf'
    )
    setFiles(prev => [...prev, ...pdfFiles])
  }

  const handleRemoveFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
    if (currentFileIndex >= files.length - 1) {
      setCurrentFileIndex(Math.max(0, files.length - 2))
    }
  }

  const handleClearAll = () => {
    setFiles([])
    setCurrentFileIndex(0)
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <h1 className="title">Label Resizer - Free PDF Cropping Tool</h1>
          <p className="subtitle">Resize Labels & Remove Headers/Footers - No Registration Required</p>

          {files.length === 0 ? (
            <FileUpload onFilesAdded={handleFilesAdded} />
          ) : (
            <PDFEditor
              files={files}
              currentFileIndex={currentFileIndex}
              onFileIndexChange={setCurrentFileIndex}
              onRemoveFile={handleRemoveFile}
              onClearAll={handleClearAll}
              onAddMore={handleFilesAdded}
            />
          )}

          <HowToUse />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
