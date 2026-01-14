import './ImageDisplay.css';

function ImageDisplay({ imageUrl, error, onDownload }) {
  if (error) {
    return (
      <div className="image-container">
        <div className="error-state">
          <span className="error-icon">⚠️</span>
          <p className="error-message">{error}</p>
        </div>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="image-container">
        <div className="empty-state">
          <div className="empty-icon">🎨</div>
          <p className="empty-text">Your generated image will appear here</p>
          <p className="empty-hint">Enter a prompt above and click Generate</p>
        </div>
      </div>
    );
  }

  return (
    <div className="image-container">
      <div className="image-wrapper">
        <img src={imageUrl} alt="Generated artwork" className="generated-image" />
        <div className="image-overlay">
          <button className="download-btn" onClick={onDownload}>
            <span className="download-icon">↓</span>
            Download
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImageDisplay;


