import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Label Resizer</h3>
            <p>Free online label resizing and PDF cropping tool. Fast, secure, and easy to use.</p>
          </div>
          
          <div className="footer-section">
            <h4>Features</h4>
            <ul>
              <li>Precise cropping & resizing</li>
              <li>Multiple files support</li>
              <li>100% client-side processing</li>
              <li>No registration required</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Privacy</h4>
            <p>Your files are processed entirely in your browser. We don't store or transmit your data.</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Label Resizer. Built with React & PDF.js</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
