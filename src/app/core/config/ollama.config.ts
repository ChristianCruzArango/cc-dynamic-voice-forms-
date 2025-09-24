import { OllamaConfig } from '../interfaces/ollama.interface';
import { environment } from '../../../environments/environment';

/**
 * Configuración centralizada para el servicio Ollama
 */
export const OLLAMA_CONFIG: OllamaConfig = {
  apiUrl: environment.ollama.apiUrl,
  model: environment.ollama.model,
  prompts: environment.ollama.prompts
};

/**
 * Modelos disponibles de Ollama
 */
export const OLLAMA_MODELS = {
  LLAMA3_1: 'llama3.1',
  LLAMA2: 'llama2',
  MISTRAL: 'mistral',
  CODELLAMA: 'codellama',
  GEMMA: 'gemma',
  VICUNA: 'vicuna'
} as const;

export type OllamaModel = typeof OLLAMA_MODELS[keyof typeof OLLAMA_MODELS];

/**
 * Configuración de los parámetros de generación
 */
export const GENERATION_PARAMS = {
  temperature: 0.7,
  maxTokens: 2048,
  topP: 0.9,
  topK: 40,
  repeatPenalty: 1.1
};

/**
 * Timeouts y reintentos
 */
export const REQUEST_CONFIG = {
  timeout: 30000, // 30 segundos
  maxRetries: 3,
  retryDelay: 1000 // 1 segundo entre reintentos
};

/**
 * Endpoints de la API de Ollama
 */
export const OLLAMA_ENDPOINTS = {
  CHAT: '/chat',
  GENERATE: '/generate',
  TAGS: '/tags',
  EMBEDDINGS: '/embeddings',
  MODEL_INFO: '/show'
} as const;

/**
 * Obtiene la configuración de Ollama
 */
export function getOllamaConfig(): OllamaConfig {
  return OLLAMA_CONFIG;
}

/**
 * Actualiza la configuración de Ollama
 */
export function updateOllamaConfig(config: Partial<OllamaConfig>): OllamaConfig {
  Object.assign(OLLAMA_CONFIG, config);
  return OLLAMA_CONFIG;
}