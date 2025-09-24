import { MessageRole } from '../enums/message-role.enum';

export interface OllamaMessage {
  role: MessageRole;
  content: string;
}

export interface OllamaResponse {
  model: string;
  created_at: string;
  message: OllamaMessage;
  done: boolean;
}

export interface OllamaConfig {
  apiUrl: string;
  model: string;
  prompts: {
    systemPrompt: string;
    addFieldsPrompt: string;
    improveFormPrompt: string;
  };
}