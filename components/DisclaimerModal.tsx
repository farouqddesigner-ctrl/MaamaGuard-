import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface DisclaimerModalProps {
  currentLang: Language;
}

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ currentLang }) => {
  const [isOpen, setIsOpen] = useState(true);
  const t = TRANSLATIONS[currentLang];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fade-in">
        <div className="text-center mb-4">
           <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 text-red-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
           </div>
           <h2 className="text-lg font-bold text-gray-800">{t.disclaimerTitle}</h2>
        </div>
        
        <p className="text-sm text-gray-600 mb-6 text-center leading-relaxed">
          {t.disclaimerText}
        </p>

        <button
          onClick={() => setIsOpen(false)}
          className="w-full bg-teal-600 text-white font-semibold py-3 rounded-xl hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/30"
        >
          {t.disclaimerBtn}
        </button>
      </div>
    </div>
  );
};