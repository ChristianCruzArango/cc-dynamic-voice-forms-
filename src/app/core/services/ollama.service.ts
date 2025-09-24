import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OllamaMessage, OllamaResponse, OllamaConfig } from '../interfaces/ollama.interface';
import { FormSchema, VALID_FIELD_TYPES, FIELD_TYPES_WITH_OPTIONS } from '../interfaces/form.interface';
import { MessageRole } from '../enums/message-role.enum';
import { getOllamaConfig, updateOllamaConfig, OLLAMA_ENDPOINTS } from '../config/ollama.config';

@Injectable({
  providedIn: 'root'
})
export class OllamaService {
  private http = inject(HttpClient);
  private config: OllamaConfig = getOllamaConfig();

  sendMessage(messages: OllamaMessage[]): Observable<OllamaResponse> {
    const systemPrompt: OllamaMessage = {
      role: MessageRole.SYSTEM,
      content: this.getSystemPrompt()
    };

    const allMessages = [systemPrompt, ...messages];

    return this.http.post<OllamaResponse>(`${this.config.apiUrl}${OLLAMA_ENDPOINTS.CHAT}`, {
      model: this.config.model,
      messages: allMessages,
      stream: false
    });
  }

  parseFormResponse(response: string): FormSchema | null {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return this.validateFormSchema(parsed) ? parsed as FormSchema : null;
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  setModel(modelName: string): void {
    this.config.model = modelName;
  }

  getModels(): Observable<any> {
    return this.http.get(`${this.config.apiUrl}${OLLAMA_ENDPOINTS.TAGS}`);
  }

  updateConfig(config: Partial<OllamaConfig>): void {
    this.config = updateOllamaConfig(config);
  }

  private getSystemPrompt(): string {
    return this.config.prompts.systemPrompt;
  }

  private validateFormSchema(data: any): boolean {
    if (!data || !data.fields || !Array.isArray(data.fields)) {
      return false;
    }

    return data.fields.every((field: any) =>
      field.name &&
      field.label &&
      field.type &&
      this.isValidFieldType(field.type) &&
      this.hasValidOptions(field)
    );
  }

  private isValidFieldType(type: string): boolean {
    return VALID_FIELD_TYPES.includes(type as any);
  }

  private hasValidOptions(field: any): boolean {
    if (FIELD_TYPES_WITH_OPTIONS.includes(field.type)) {
      return field.options &&
             Array.isArray(field.options) &&
             field.options.length > 0 &&
             field.options.every((opt: any) => opt.value && opt.label);
    }
    return true;
  }
}
