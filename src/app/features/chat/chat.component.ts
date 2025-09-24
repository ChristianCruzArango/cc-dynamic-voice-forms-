import { Component, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OllamaService } from '../../core/services/ollama.service';
import { DynamicFormComponent } from '../dynamic-form/dynamic-form.component';
import { ChatMessageModel } from '../../core/models/chat-message.model';
import { OllamaMessage } from '../../core/interfaces/ollama.interface';
import { MessageRole } from '../../core/enums/message-role.enum';
import {
  getBrowserLanguage
} from '../../core/constants/translations';
import {
  getChatTranslations,
  ChatTranslations
} from './chat.translations';
import {
  AVAILABLE_MODELS,
  getDefaultModel
} from '../../core/config/models.config';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule, DynamicFormComponent],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  messages = signal<ChatMessageModel[]>([]);
  inputMessage = '';
  isLoading = signal(false);
  selectedModel = getDefaultModel();
  availableModels = AVAILABLE_MODELS;
  translations = signal<ChatTranslations>(getChatTranslations(getBrowserLanguage()));
  currentLanguage = signal<string>(getBrowserLanguage());

  MessageRole = MessageRole;

  constructor(private ollamaService: OllamaService) {
    this.initializeChat();
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private initializeChat(): void {
    const welcomeMessage = new ChatMessageModel({
      role: MessageRole.ASSISTANT,
      content: this.translations().welcomeMessage,
    });
    this.messages.set([welcomeMessage]);
  }

  async sendMessage(): Promise<void> {
    const message = this.inputMessage.trim();
    if (!message || this.isLoading()) return;

    const userMessage = new ChatMessageModel({
      role: MessageRole.USER,
      content: message
    });

    this.messages.update(msgs => [...msgs, userMessage]);
    this.inputMessage = '';
    this.isLoading.set(true);

    try {
      const ollamaMessages: OllamaMessage[] = this.messages()
        .filter(m => m.role !== 'assistant' || !m.content.includes('¡Hola!'))
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      this.ollamaService.sendMessage(ollamaMessages).subscribe({
        next: (response) => {
          const formSchema = this.ollamaService.parseFormResponse(response.message.content);

          const assistantMessage = new ChatMessageModel({
            role: MessageRole.ASSISTANT,
            content: formSchema
              ? this.translations().messages.formGenerated
              : response.message.content,
            formSchema: formSchema || undefined
          });

          this.messages.update(msgs => [...msgs, assistantMessage]);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error:', error);
          const errorMessage = new ChatMessageModel({
            role: MessageRole.ASSISTANT,
            content: this.translations().messages.connectionError
          });
          this.messages.update(msgs => [...msgs, errorMessage]);
          this.isLoading.set(false);
        }
      });
    } catch (error) {
      console.error('Error:', error);
      this.isLoading.set(false);
    }
  }

  sendPredefinedMessage(message: string): void {
    this.inputMessage = message;
    this.sendMessage();
  }

  modelChange(): void {
    this.ollamaService.setModel(this.selectedModel);
  }

  clearChat(): void {
    this.initializeChat();
  }

  private scrollToBottom(): void {
    try {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Error al hacer scroll:', err);
    }
  }

  getPlaceholder(): string {
    return this.translations().placeholder;
  }

  getSendButtonText(): string {
    return this.translations().sendButton;
  }

  getModelLabel(): string {
    return this.translations().modelLabel;
  }

  getLoadingMessage(): string {
    return this.translations().loading;
  }

  getClearChatText(): string {
    return this.translations().messages.clearChat;
  }

  getTitle(): string {
    return this.translations().title;
  }

  getUserLabel(): string {
    return this.translations().userLabel;
  }

  getAssistantLabel(): string {
    return this.translations().assistantLabel;
  }

  getFormGeneratedTitle(): string {
    return this.translations().formGeneratedTitle;
  }

  getQuickSuggestions(): string {
    return this.translations().quickSuggestions;
  }

  getSuggestion(type: 'contact' | 'cascade' | 'registration' | 'survey'): string {
    return this.translations().suggestions[type];
  }
}
