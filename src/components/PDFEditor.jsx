import { useState, useEffect, useRef } from 'react'
import { PDFDocument, rgb } from 'pdf-lib'
import * as pdfjsLib from 'pdfjs-dist'
import './PDFEditor.css'

// Configure PDF.js worker - use a more reliable CDN
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`

function PDFEditor({ files, currentFileIndex, onFileIndexChange, onRemoveFile, onClearAll, onAddMore }) {
  const [pdfPages, setPdfPages] = useState([])
  const [cropAreas, setCropAreas] = useState({})
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPos, setStartPos] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [applyToAll, setApplyToAll] = useState(true)
  const [cropMode, setCropMode] = useState('remove')
  const [whiteBorder, setWhiteBorder] = useState(0) // white border in points
  const canvasRefs = useRef([])
  const fileInputRef = useRef(null)

  useEffect(() => {
    loadPDF(files[currentFileIndex])
  }, [currentFileIndex, files])

  const loadPDF = async (file) => {
    setLoading(true)
    setPdfPages([])
    canvasRefs.current = []
    
    try {
      console.log('=== Loading PDF:', file.name, '===')
      const arrayBuffer = await file.arrayBuffer()
      console.log('ArrayBuffer size:', arrayBuffer.byteLength, 'bytes')
      
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer })
      const pdf = await loadingTask.promise
      
      console.log('✓ PDF loaded successfully, total pages:', pdf.numPages)
      
      const pages = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        pages.push(page)
        console.log(`✓ Page ${i} loaded`)
      }
      
      console.log('✓ All pages loaded, setting state...')
      setPdfPages(pages)
      
      // Give React time to create canvas elements
      setTimeout(() => {
        console.log('Canvas refs available:', canvasRefs.current.length)
        renderPages(pages)
        setLoading(false)
      }, 200)
    } catch (error) {
      console.error('❌ Error loading PDF:', error)
      alert('Error loading PDF file: ' + error.message)
      setLoading(false)
    }
  }

  const renderPages = async (pages) => {
    console.log('Starting to render', pages.length, 'pages')
    
    for (let i = 0; i < pages.length; i++) {
      try {
        const page = pages[i]
        
        // Wait for canvas ref to be available
        await new Promise(resolve => setTimeout(resolve, 50))
        
        const canvas = canvasRefs.current[i]
        if (!canvas) {
          console.error(`Canvas ${i} not found in refs`)
          continue
        }

        console.log(`Starting render for page ${i + 1}`)
        
        const scale = 1.5
        const viewport = page.getViewport({ scale })
        const context = canvas.getContext('2d')
        
        if (!context) {
          console.error(`Could not get 2d context for canvas ${i}`)
          continue
        }
        
        canvas.height = viewport.height
        canvas.width = viewport.width
        canvas.style.width = '100%'
        canvas.style.height = 'auto'

        console.log(`Canvas ${i + 1} dimensions: ${canvas.width}x${canvas.height}`)

        // White background
        context.fillStyle = 'white'
        context.fillRect(0, 0, canvas.width, canvas.height)

        const renderContext = {
          canvasContext: context,
          viewport: viewport
        }

        const renderTask = page.render(renderContext)
        await renderTask.promise
        
        console.log(`✓ Page ${i + 1} rendered successfully`)
      } catch (error) {
        console.error(`Error rendering page ${i + 1}:`, error)
      }
    }
    console.log('✓ All pages rendering complete')
  }

  const handleMouseDown = (e, pageIndex) => {
    const canvas = canvasRefs.current[pageIndex]
    const rect = canvas.getBoundingClientRect()
    
    // Account for canvas scaling
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    
    const x = (e.clientX - rect.left) * scaleX
    const y = (e.clientY - rect.top) * scaleY

    setIsDrawing(true)
    setStartPos({ x, y, pageIndex })
  }

  const handleMouseMove = (e, pageIndex) => {
    if (!isDrawing || startPos.pageIndex !== pageIndex) return

    const canvas = canvasRefs.current[pageIndex]
    const rect = canvas.getBoundingClientRect()
    
    // Account for canvas scaling
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    
    const x = (e.clientX - rect.left) * scaleX
    const y = (e.clientY - rect.top) * scaleY

    const width = x - startPos.x
    const height = y - startPos.y

    setCropAreas(prev => ({
      ...prev,
      [`${currentFileIndex}-${pageIndex}`]: {
        x: startPos.x,
        y: startPos.y,
        width,
        height
      }
    }))
  }

  const handleMouseUp = () => {
    if (isDrawing && startPos && applyToAll) {
      const currentCropKey = `${currentFileIndex}-${startPos.pageIndex}`
      const currentCropArea = cropAreas[currentCropKey]
      
      if (currentCropArea && Math.abs(currentCropArea.width) > 10 && Math.abs(currentCropArea.height) > 10) {
        const newCropAreas = { ...cropAreas }
        
        for (let i = 0; i < pdfPages.length; i++) {
          newCropAreas[`${currentFileIndex}-${i}`] = { ...currentCropArea }
        }
        
        setCropAreas(newCropAreas)
      }
    }
    setIsDrawing(false)
  }

  const handleCropAll = async () => {
    setProcessing(true)
    try {
      for (let i = 0; i < files.length; i++) {
        await processPDF(files[i], i)
      }
      alert('All PDFs processed successfully!')
    } catch (error) {
      console.error('Error processing PDFs:', error)
      alert('Error processing PDFs')
    } finally {
      setProcessing(false)
    }
  }

  const processPDF = async (file, fileIndex) => {
    const arrayBuffer = await file.arrayBuffer()
    const pdfDoc = await PDFDocument.load(arrayBuffer)
    const newPdfDoc = await PDFDocument.create()
    const pages = pdfDoc.getPages()

    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
      const cropKey = `${fileIndex}-${pageIndex}`
      const cropArea = cropAreas[cropKey]

      const page = pages[pageIndex]
      const { width: pageWidth, height: pageHeight } = page.getSize()

      if (cropArea && Math.abs(cropArea.width) > 10 && Math.abs(cropArea.height) > 10) {
        const canvas = canvasRefs.current[pageIndex]
        if (!canvas) {
          const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [pageIndex])
          newPdfDoc.addPage(copiedPage)
          continue
        }
        
        const canvasWidth = canvas.width
        const canvasHeight = canvas.height
        
        const scaleX = pageWidth / canvasWidth
        const scaleY = pageHeight / canvasHeight

        let x1 = Math.max(0, Math.min(cropArea.x, cropArea.x + cropArea.width))
        let y1 = Math.max(0, Math.min(cropArea.y, cropArea.y + cropArea.height))
        let x2 = Math.min(canvasWidth, Math.max(cropArea.x, cropArea.x + cropArea.width))
        let y2 = Math.min(canvasHeight, Math.max(cropArea.y, cropArea.y + cropArea.height))

        const pdfX1 = x1 * scaleX
        const pdfX2 = x2 * scaleX
        const pdfY1 = (canvasHeight - y1) * scaleY
        const pdfY2 = (canvasHeight - y2) * scaleY

        console.log('Debug info:', {
          pageIndex,
          canvasWidth,
          canvasHeight,
          pageWidth,
          pageHeight,
          scaleX,
          scaleY,
          canvasCoords: { x1, y1, x2, y2 },
          pdfCoords: { x1: pdfX1, y1: pdfY1, x2: pdfX2, y2: pdfY2 },
          mode: cropMode,
          whiteBorder
        })

        if (cropMode === 'keep') {
          const cropX = pdfX1
          const cropY = Math.min(pdfY1, pdfY2)
          const cropWidth = pdfX2 - pdfX1
          const cropHeight = Math.abs(pdfY1 - pdfY2)
          
          // Apply white border - expand the crop area
          const finalCropX = Math.max(0, cropX - whiteBorder)
          const finalCropY = Math.max(0, cropY - whiteBorder)
          const finalCropWidth = Math.min(pageWidth - finalCropX, cropWidth + (whiteBorder * 2))
          const finalCropHeight = Math.min(pageHeight - finalCropY, cropHeight + (whiteBorder * 2))
          
          const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [pageIndex])
          copiedPage.setCropBox(finalCropX, finalCropY, finalCropWidth, finalCropHeight)
          newPdfDoc.addPage(copiedPage)
        } else {
          const centerY = (y1 + y2) / 2
          const isTopHalf = centerY < canvasHeight / 2
          
          if (isTopHalf) {
            // Removing from top - keep bottom
            // The selection marks what to remove, so keep from BELOW the selection
            const newCropY = 0
            const newCropHeight = Math.min(pdfY1, pdfY2) - whiteBorder
            
            const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [pageIndex])
            copiedPage.setCropBox(0, newCropY, pageWidth, Math.max(0, newCropHeight))
            newPdfDoc.addPage(copiedPage)
            console.log('Removing top, keeping bottom:', { newCropY, newCropHeight, whiteBorder })
          } else {
            // Removing from bottom - keep top
            // The selection marks what to remove, so keep from ABOVE the selection
            const newCropY = Math.max(pdfY1, pdfY2) + whiteBorder
            const newCropHeight = pageHeight - newCropY
            
            const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [pageIndex])
            copiedPage.setCropBox(0, newCropY, pageWidth, Math.max(0, newCropHeight))
            newPdfDoc.addPage(copiedPage)
            console.log('Removing bottom, keeping top:', { newCropY, newCropHeight, whiteBorder })
          }
        }
      } else {
        // No crop area - copy page as is
        const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [pageIndex])
        newPdfDoc.addPage(copiedPage)
      }
    }

    const pdfBytes = await newPdfDoc.save()
    downloadPDF(pdfBytes, file.name.replace('.pdf', '_cropped.pdf'))
  }

  const downloadPDF = (pdfBytes, filename) => {
    const blob = new Blob([pdfBytes], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleAddMore = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (e) => {
    const newFiles = e.target.files
    if (newFiles.length > 0) {
      onAddMore(newFiles)
    }
  }

  return (
    <div className="pdf-editor">
      <div className="editor-header">
        <div className="file-tabs">
          {files.map((file, index) => (
            <div
              key={index}
              className={`file-tab ${index === currentFileIndex ? 'active' : ''}`}
              onClick={() => onFileIndexChange(index)}
            >
              <span>{file.name}</span>
              <button
                className="remove-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  onRemoveFile(index)
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="editor-actions">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            multiple
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
          
          <div className="controls-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={applyToAll}
                onChange={(e) => setApplyToAll(e.target.checked)}
              />
              <span>Apply to all pages</span>
            </label>
            
            <label className="radio-group">
              <span className="radio-label-text">Mode:</span>
              <label className="radio-label">
                <input
                  type="radio"
                  name="cropMode"
                  value="remove"
                  checked={cropMode === 'remove'}
                  onChange={(e) => setCropMode(e.target.value)}
                />
                <span>Remove header/footer</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="cropMode"
                  value="keep"
                  checked={cropMode === 'keep'}
                  onChange={(e) => setCropMode(e.target.value)}
                />
                <span>Keep only selection</span>
              </label>
            </label>

            <button className="btn btn-warning" onClick={() => setCropAreas({})}>
              Clear Selection
            </button>
            
            <label className="border-control">
              <span>White border:</span>
              <input
                type="number"
                value={whiteBorder}
                onChange={(e) => setWhiteBorder(Number(e.target.value))}
                min="0"
                max="100"
                step="5"
              />
              <span className="unit">pt</span>
            </label>
          </div>
          
          <button className="btn btn-secondary" onClick={handleAddMore}>
            + Add More Files
          </button>
          <button className="btn btn-danger" onClick={onClearAll}>
            Clear All
          </button>
          <button
            className="btn btn-primary"
            onClick={handleCropAll}
            disabled={processing || Object.keys(cropAreas).length === 0}
          >
            {processing ? 'Processing...' : 'Crop & Download All'}
          </button>
        </div>
      </div>

      <div className="pdf-viewer">
        {loading && (
          <div className="loading-message">
            <p>Loading PDF pages...</p>
          </div>
        )}
        
        {!loading && (
          <>
            <div className="instructions">
              <p>📌 {cropMode === 'keep' 
                ? 'Draw a rectangle around the area you want to KEEP (everything else will be removed)' 
                : 'Draw a rectangle around the header/footer you want to REMOVE (everything else will be kept)'}</p>
              <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                {applyToAll ? '✨ Crop area will apply to ALL pages' : '✨ Draw different areas for each page'}
              </p>
              <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#d32f2f', fontWeight: 'bold' }}>
                ⚠️ Current mode: {cropMode === 'keep' ? 'KEEP selected area' : 'REMOVE selected area'}
              </p>
            </div>

            <div className="pages-container">
              {pdfPages.map((_, pageIndex) => (
                <div key={pageIndex} className="page-wrapper">
                  <div className="page-number">Page {pageIndex + 1}</div>
                  <div className="canvas-container">
                    <canvas
                      ref={el => canvasRefs.current[pageIndex] = el}
                      onMouseDown={(e) => handleMouseDown(e, pageIndex)}
                      onMouseMove={(e) => handleMouseMove(e, pageIndex)}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                    />
                    {cropAreas[`${currentFileIndex}-${pageIndex}`] && (() => {
                      const area = cropAreas[`${currentFileIndex}-${pageIndex}`]
                      const canvas = canvasRefs.current[pageIndex]
                      if (!canvas) return null
                      
                      const rect = canvas.getBoundingClientRect()
                      const scaleX = rect.width / canvas.width
                      const scaleY = rect.height / canvas.height
                      
                      return (
                        <div
                          className="crop-overlay"
                          style={{
                            left: area.x * scaleX,
                            top: area.y * scaleY,
                            width: area.width * scaleX,
                            height: area.height * scaleY
                          }}
                        />
                      )
                    })()}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default PDFEditor
