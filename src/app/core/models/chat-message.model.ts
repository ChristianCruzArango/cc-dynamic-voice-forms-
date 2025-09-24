import { ChatMessage } from '../interfaces/chat.interface';
import { FormSchema } from '../interfaces/form.interface';
import { MessageRole } from '../enums/message-role.enum';

export class ChatMessageModel implements ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  formSchema?: FormSchema;

  constructor(data: Partial<ChatMessage>) {
    this.id = data.id || this.generateId();
    this.role = data.role || MessageRole.USER;
    this.content = data.content || '';
    this.timestamp = data.timestamp || new Date();
    this.formSchema = data.formSchema;
  }

  private generateId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}