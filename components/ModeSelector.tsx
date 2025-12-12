import React from 'react';
import { AccessibilityMode, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface ModeSelectorProps {
  currentLang: Language;
  onSelectMode: (mode: AccessibilityMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentLang, onSelectMode }) => {
  const t = TRANSLATIONS[currentLang];

  const modes = [
    { id: AccessibilityMode.NORMAL, label: t.modes.normal, icon: "👋", color: "bg-teal-100 text-teal-800" },
    { id: AccessibilityMode.VOICE, label: t.modes.voice, icon: "🎤", color: "bg-blue-100 text-blue-800" },
    { id: AccessibilityMode.LOW_LITERACY, label: t.modes.low_literacy, icon: "📖", color: "bg-green-100 text-green-800" },
    { id: AccessibilityMode.VISION_IMPAIRED, label: t.modes.vision, icon: "👁️", color: "bg-purple-100 text-purple-800" },
    { id: AccessibilityMode.HEARING_IMPAIRED, label: t.modes.hearing, icon: "👂", color: "bg-orange-100 text-orange-800" },
    { id: AccessibilityMode.DISABILITY_SUPPORT, label: t.modes.disability, icon: "♿", color: "bg-red-100 text-red-800" },
  ];

  return (
    <div className="flex-1 flex flex-col justify-center p-6 bg-gray-50 animate-fade-in">
      <h2 className="text-xl font-bold text-center mb-6 text-gray-800">{t.selectMode}</h2>
      <div className="grid grid-cols-1 gap-4">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onSelectMode(mode.id)}
            className={`${mode.color} p-4 rounded-xl flex items-center gap-4 transition-transform hover:scale-102 hover:shadow-md border border-gray-200/50`}
          >
            <span className="text-2xl">{mode.icon}</span>
            <span className="font-semibold text-lg">{mode.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};