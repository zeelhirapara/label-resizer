import './HowToUse.css'

function HowToUse() {
  return (
    <div className="how-to-use" id="how-to">
      <h2>How to Use Label Resizer</h2>
      
      <div className="steps">
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>Upload PDF Files</h3>
            <p>Drag and drop your PDF files or click to browse. You can upload multiple files at once.</p>
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Select Crop Area</h3>
            <p>Click and drag on each page to draw a rectangle around the area you want to keep or remove.</p>
          </div>
        </div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-content">
            <h3>Process & Download</h3>
            <p>Click "Crop & Download All" to process your files. Each resized PDF will download automatically.</p>
          </div>
        </div>
      </div>

      <div className="faq">
        <h3>Frequently Asked Questions</h3>
        
        <div className="faq-item">
          <h4>Is my data secure?</h4>
          <p>Yes! All PDF processing happens entirely in your browser. Your files never leave your device and are not uploaded to any server.</p>
        </div>

        <div className="faq-item">
          <h4>Is there a file size limit?</h4>
          <p>The only limit is your browser's memory. Most modern browsers can handle PDFs up to several hundred megabytes.</p>
        </div>

        <div className="faq-item">
          <h4>Can I crop multiple pages differently?</h4>
          <p>Yes! You can draw different crop areas for each page of your PDF. Each page will be cropped according to its own selection.</p>
        </div>

        <div className="faq-item">
          <h4>What is the white border feature?</h4>
          <p>The white border adds extra margin from your selected area. Use it to add spacing when removing headers or to expand your selection area.</p>
        </div>
      </div>
    </div>
  )
}

export default HowToUse
