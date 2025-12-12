import React from 'react';
import { Message, Sender, RiskLevel } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const formatText = (text: string) => {
  // Bold formatting for key sections based on the prompt structure
  const formatted = text
    .replace(/Risk Level:/gi, '<br/><strong>Risk Level:</strong>')
    .replace(/Why:/gi, '<br/><strong>Why:</strong>')
    .replace(/What to Do:/gi, '<br/><strong>What to Do:</strong>')
    .replace(/When to Seek Help:/gi, '<br/><strong>When to Seek Help:</strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'); // Markdown bold to HTML bold

  return { __html: formatted };
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  // Determine border color based on detected risk level in text (simple heuristic for UI flare)
  let riskBorder = "border-transparent";
  if (!isUser) {
    if (message.text.toLowerCase().includes("high risk")) riskBorder = "border-l-4 border-l-red-500";
    else if (message.text.toLowerCase().includes("moderate risk")) riskBorder = "border-l-4 border-l-yellow-500";
    else if (message.text.toLowerCase().includes("low risk")) riskBorder = "border-l-4 border-l-green-500";
  }

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm text-sm md:text-base leading-relaxed overflow-hidden ${
          isUser
            ? 'bg-teal-600 text-white rounded-tr-none'
            : `bg-white text-gray-800 rounded-tl-none ${riskBorder}`
        }`}
      >
        {message.attachment && (
          <div className="mb-2">
            <img
              src={message.attachment.previewUrl}
              alt="User upload"
              className="max-h-48 rounded-lg border border-gray-200 object-cover"
            />
          </div>
        )}
        <div 
          className="whitespace-pre-wrap break-words"
          dangerouslySetInnerHTML={formatText(message.text)}
        />
        <span className={`text-[10px] block mt-1 text-right ${isUser ? 'text-teal-200' : 'text-gray-400'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};