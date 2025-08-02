export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  response?: string;
  sources?: Source[];
  linked_sources?: Source[];
  timestamp: Date;
  isLoading?: boolean;
}

export interface Source {
  document_name: string;
  page_number: number;
}

export interface Document {
  id: string;
  name: string;
  uploadDate: Date;
  size: number;
}

export interface ChatRequest {
  userId: string;
  message: string;
}

export interface ChatResponse {
  response: string;
  sources: Source[];
  linked_sources: Source[];
}