import { useState, useRef } from 'react'
import './FileUpload.css'

function FileUpload({ onFilesAdded }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      onFilesAdded(files)
    }
  }

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files.length > 0) {
      onFilesAdded(files)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="upload-section">
      <div
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
        
        <div className="upload-icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 16v32M16 32h32"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        
        <h2>Drop PDF files here</h2>
        <p>or click to browse</p>
        <span className="file-info">Supports multiple PDF files</span>
      </div>

      <div className="features" id="features">
        <div className="feature-card">
          <div className="feature-icon">🎯</div>
          <h3>Precise Cropping</h3>
          <p>Draw custom crop areas with pixel-perfect accuracy</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h3>100% Secure</h3>
          <p>All processing happens in your browser. Files never leave your device</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Fast & Free</h3>
          <p>No registration, no limits, completely free to use</p>
        </div>
      </div>
    </div>
  )
}

export default FileUpload
