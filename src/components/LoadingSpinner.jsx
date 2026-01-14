import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="loading-content">
        <div className="spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-core"></div>
        </div>
        <p className="loading-text">Creating your masterpiece...</p>
        <p className="loading-hint">This may take a few seconds</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;


