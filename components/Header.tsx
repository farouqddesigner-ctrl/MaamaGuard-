import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentLang, onLanguageChange }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <header className="bg-teal-600 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 font-bold text-xl shadow-inner">
            M
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">MaamaGuard</h1>
            <p className="text-xs text-teal-100 opacity-90">{t.headerSubtitle}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <select 
            value={currentLang}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="bg-teal-700 text-white text-xs py-1 px-2 rounded border border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-300 cursor-pointer"
          >
            <option value="en">English</option>
            <option value="pcm">Pidgin</option>
            <option value="yo">Yorùbá</option>
            <option value="ha">Hausa</option>
            <option value="ig">Igbo</option>
            <option value="fr">Français</option>
            <option value="ar">العربية</option>
          </select>
          <div className="text-xs bg-teal-800 px-2 py-1 rounded text-teal-100 hidden sm:block">
            Beta
          </div>
        </div>
      </div>
    </header>
  );
};