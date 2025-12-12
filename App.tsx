import React, { useState } from 'react';
import { Header } from './components/Header';
import { ChatInterface } from './components/ChatInterface';
import { DisclaimerModal } from './components/DisclaimerModal';
import { ModeSelector } from './components/ModeSelector';
import { Language, AccessibilityMode } from './types';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [mode, setMode] = useState<AccessibilityMode | null>(null);

  const handleModeSelect = (selectedMode: AccessibilityMode) => {
    setMode(selectedMode);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-200">
      <Header currentLang={language} onLanguageChange={setLanguage} />
      
      {!mode ? (
        <ModeSelector currentLang={language} onSelectMode={handleModeSelect} />
      ) : (
        <>
          <ChatInterface currentLang={language} mode={mode} />
          <DisclaimerModal currentLang={language} />
        </>
      )}
    </div>
  );
}

export default App;