import { OllamaMessage } from './ollama.interface';
import { FormSchema } from './form.interface';

export interface ChatMessage extends OllamaMessage {
  id: string;
  timestamp: Date;
  formSchema?: FormSchema;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
}