import { useState } from 'react';
import './PromptInput.css';

function PromptInput({ onGenerate, isLoading }) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt.trim());
    }
  };

  const placeholders = [
    "A serene Japanese garden at sunset...",
    "A cyberpunk city with neon lights...",
    "A cozy cabin in a snowy forest...",
    "An underwater palace made of coral...",
  ];

  const randomPlaceholder = placeholders[Math.floor(Math.random() * placeholders.length)];

  return (
    <form className="prompt-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <textarea
          className="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={randomPlaceholder}
          rows={3}
          disabled={isLoading}
        />
        <div className="input-glow"></div>
      </div>
      <button 
        type="submit" 
        className={`generate-btn ${isLoading ? 'loading' : ''}`}
        disabled={!prompt.trim() || isLoading}
      >
        {isLoading ? (
          <>
            <span className="btn-spinner"></span>
            Generating...
          </>
        ) : (
          <>
            <span className="btn-icon">✨</span>
            Generate Image
          </>
        )}
      </button>
    </form>
  );
}

export default PromptInput;


