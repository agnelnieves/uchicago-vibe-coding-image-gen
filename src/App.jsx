import { useState } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { generateImage } from './services/gemini';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (prompt) => {
    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    const result = await generateImage(prompt);

    if (result.success) {
      setImageUrl(result.imageUrl);
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  };

  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `generated-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app">
      <div className="background-effects">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <main className="main-content">
        <Header />
        <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
        
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <ImageDisplay 
            imageUrl={imageUrl} 
            error={error} 
            onDownload={handleDownload} 
          />
        )}
      </main>

      <footer className="footer">
        <p>Powered by Google Gemini AI</p>
      </footer>
    </div>
  );
}

export default App;
