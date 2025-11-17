
export interface User {
  id?: number;
  name: string;
  phone: string;
}

export interface InteractionLog {
  id: number;
  userId?: number;
  user?: User;
  startTime: Date;
  endTime: Date | null;
  duration: number | null;
  transcript: TranscriptMessage[];
  events: { type: string; timestamp: Date }[];
}

export interface TranscriptMessage {
  speaker: 'user' | 'agent';
  text: string;
  timestamp: Date;
}

export interface SystemPrompt {
  id: number;
  name: string;
  content: string;
  isActive: boolean;
}

export interface KnowledgeBaseItem {
  id: number;
  fileName: string;
  fileType: string;
  uploadDate: Date;
}

export interface AppSettings {
  language: 'English' | 'Telugu' | 'Hindi' | 'Telugu-English Mix';
}
