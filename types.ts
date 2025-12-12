export enum Sender {
  USER = 'user',
  AI = 'ai',
  SYSTEM = 'system'
}

export enum RiskLevel {
  LOW = 'LOW RISK',
  MODERATE = 'MODERATE RISK',
  HIGH = 'HIGH RISK',
  UNKNOWN = 'UNKNOWN'
}

export type Language = 'en' | 'yo' | 'ha' | 'ig' | 'fr' | 'ar' | 'pcm';

export enum AccessibilityMode {
  NORMAL = 'normal',
  VOICE = 'voice',
  LOW_LITERACY = 'low_literacy',
  VISION_IMPAIRED = 'vision_impaired',
  HEARING_IMPAIRED = 'hearing_impaired',
  DISABILITY_SUPPORT = 'disability_support'
}

export interface Attachment {
  mimeType: string;
  data: string; // Base64 string
  previewUrl: string;
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  attachment?: Attachment;
  riskLevel?: RiskLevel; // Optional, only for AI responses if parsed
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}