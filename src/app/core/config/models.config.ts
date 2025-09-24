/**
 * Configuración de modelos disponibles
 */

export interface ModelConfig {
  id: string;
  name: string;
  description?: string;
}

export const AVAILABLE_MODELS: ModelConfig[] = [
  {
    id: 'llama3.1',
    name: 'Llama 3.1',
    description: 'Modelo general de última generación'
  },
  {
    id: 'llama2',
    name: 'Llama 2',
    description: 'Modelo general estable'
  },
  {
    id: 'mistral',
    name: 'Mistral',
    description: 'Modelo rápido y eficiente'
  },
  {
    id: 'codellama',
    name: 'Code Llama',
    description: 'Especializado en código'
  }
];

export const DEFAULT_MODEL = 'llama3.1';

/**
 * Obtiene la configuración de un modelo por su ID
 */
export function getModelById(modelId: string): ModelConfig | undefined {
  return AVAILABLE_MODELS.find(model => model.id === modelId);
}

/**
 * Obtiene los IDs de los modelos disponibles
 */
export function getAvailableModelIds(): string[] {
  return AVAILABLE_MODELS.map(model => model.id);
}

/**
 * Obtiene el modelo por defecto
 */
export function getDefaultModel(): string {
  return DEFAULT_MODEL;
}