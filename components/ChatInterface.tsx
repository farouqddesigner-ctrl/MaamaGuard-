import React, { useState, useEffect, useRef } from 'react';
import { Message, Sender, Language, AccessibilityMode } from '../types';
import { TRANSLATIONS } from '../constants';
import { sendMessageToMaamaGuard, initializeChat } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';

interface ChatInterfaceProps {
  currentLang: Language;
  mode: AccessibilityMode;
}

// Add type for Speech Recognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ currentLang, mode }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ file: File; preview: string } | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null); // Store recognition instance
  const textBeforeRecording = useRef(''); // Store text before recording starts

  const t = TRANSLATIONS[currentLang];

  // Visual adjustments based on mode
  const isVisionImpaired = mode === AccessibilityMode.VISION_IMPAIRED;
  const isVoiceMode = mode === AccessibilityMode.VOICE;

  // Initialize chat
  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      setMessages([]); 
      await initializeChat(currentLang, mode);
      
      let initText = t.initialMessage;
      // Prepend specific prompts if Disability Mode
      if (mode === AccessibilityMode.DISABILITY_SUPPORT) {
         initText = currentLang === 'en' ? "Hi Mama. Before we start, do you have any specific conditions I should know about? (e.g., mobility issues, vision/hearing impairments, or chronic illnesses?)" : t.initialMessage;
      }

      setMessages([
        {
          id: 'init-1',
          text: initText,
          sender: Sender.AI,
          timestamp: new Date(),
        },
      ]);
      
      // Auto-speak initial message in Voice Mode or Vision Impaired Mode
      if (mode === AccessibilityMode.VOICE || mode === AccessibilityMode.VISION_IMPAIRED) {
        speakText(initText);
      }

      setIsLoading(false);
    };
    init();
  }, [currentLang, mode, t.initialMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Clean up recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Speech to Text
  const toggleListening = () => {
    // If already listening, stop it
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    const recognition = new SpeechRecognition();
    // Map languages to locale codes supported by Web Speech API
    // Note: African language support varies by browser/OS.
    recognition.lang = currentLang === 'en' ? 'en-US' : 
                       currentLang === 'pcm' ? 'en-NG' : 
                       currentLang === 'yo' ? 'yo-NG' : 
                       currentLang === 'ha' ? 'ha-NG' : 
                       currentLang === 'ig' ? 'ig-NG' : 
                       currentLang === 'fr' ? 'fr-FR' :
                       currentLang === 'ar' ? 'ar-SA' : 'en-US'; 
    
    recognition.interimResults = true;
    recognition.continuous = false; // Stop automatically after silence for better UX on mobile

    recognition.onstart = () => {
      setIsListening(true);
      textBeforeRecording.current = inputText; // Snapshot existing text
    };
    
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }
      
      // Combine previous text with new transcript
      const prefix = textBeforeRecording.current ? textBeforeRecording.current + ' ' : '';
      setInputText(prefix + transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Text to Speech
  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // Stop previous
    const utterance = new SpeechSynthesisUtterance(text);
    // Attempt to set voice based on lang roughly
    utterance.lang = currentLang === 'en' ? 'en-US' : 
                     currentLang === 'pcm' ? 'en-NG' : 
                     currentLang === 'fr' ? 'fr-FR' :
                     currentLang === 'ar' ? 'ar-SA' : 'en-GB'; 
    utterance.rate = isVoiceMode || isVisionImpaired ? 0.9 : 1.0; // Slower for voice mode
    window.speechSynthesis.speak(utterance);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedFile({
          file,
          preview: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSendMessage = async () => {
    if ((!inputText.trim() && !selectedFile) || isLoading) return;

    const newMessageId = Date.now().toString();
    const userMessage: Message = {
      id: newMessageId,
      text: inputText,
      sender: Sender.USER,
      timestamp: new Date(),
      attachment: selectedFile
        ? {
            mimeType: selectedFile.file.type,
            data: selectedFile.preview.split(',')[1],
            previewUrl: selectedFile.preview,
          }
        : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    const tempFile = selectedFile;
    clearFile();
    setIsLoading(true);

    try {
      const responseText = await sendMessageToMaamaGuard(
        userMessage.text,
        userMessage.attachment ? { mimeType: userMessage.attachment.mimeType, data: userMessage.attachment.data } : undefined
      );

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: Sender.AI,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (mode === AccessibilityMode.VOICE || mode === AccessibilityMode.VISION_IMPAIRED) {
        speakText(responseText);
      }

    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: t.errorConn,
        sender: Sender.SYSTEM,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const containerClasses = isVisionImpaired ? "text-lg" : "text-sm md:text-base";

  return (
    <div className={`flex flex-col h-[calc(100vh-64px)] bg-gray-50 ${containerClasses}`}>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-hide space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={isVisionImpaired ? "mb-8" : "mb-4"}>
             <MessageBubble message={msg} />
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className={`bg-white p-3 border-t border-gray-200 sticky bottom-0 ${isVisionImpaired ? 'p-5' : ''}`}>
        {selectedFile && (
          <div className="flex items-center gap-2 mb-2 p-2 bg-gray-100 rounded-lg">
            <img src={selectedFile.preview} alt="Selected" className="h-12 w-12 object-cover rounded" />
            <span className="text-xs text-gray-600 truncate flex-1">{selectedFile.file.name}</span>
            <button onClick={clearFile} className="text-gray-500 hover:text-red-500 p-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        
        <div className="flex items-end gap-2 max-w-md mx-auto">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-teal-600 bg-teal-50 rounded-full hover:bg-teal-100 transition-colors shrink-0"
            title={t.uploadTitle}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${isVisionImpaired ? 'w-8 h-8' : ''}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
            </svg>
          </button>

          {/* Voice Input Button */}
          <button
             onClick={toggleListening}
             className={`p-3 rounded-full shrink-0 transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-blue-600 bg-blue-50 hover:bg-blue-100'}`}
             title="Voice Input"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${isVisionImpaired ? 'w-8 h-8' : ''}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          </button>
          
          <div className="flex-1 bg-gray-100 rounded-2xl flex items-center px-4 py-2 border border-transparent focus-within:border-teal-500 transition-colors">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={isListening ? "Listening..." : t.placeholder}
              className={`w-full bg-transparent border-none focus:ring-0 resize-none max-h-24 py-2 outline-none text-gray-900 ${isVisionImpaired ? 'text-lg placeholder:text-gray-600' : 'text-sm placeholder:text-gray-500'}`}
              rows={1}
              style={{ minHeight: '40px' }}
            />
          </div>

          <button
            onClick={handleSendMessage}
            disabled={(!inputText.trim() && !selectedFile) || isLoading}
            className={`p-3 rounded-full shrink-0 transition-colors ${
              (!inputText.trim() && !selectedFile) || isLoading
                ? 'bg-gray-200 text-gray-400'
                : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-6 h-6 ${isVisionImpaired ? 'w-8 h-8' : ''}`}>
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};