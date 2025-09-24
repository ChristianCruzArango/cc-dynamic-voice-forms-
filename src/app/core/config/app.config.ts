/**
 * Configuración general de la aplicación
 */

/**
 * Configuración de la aplicación
 */
export const APP_CONFIG = {
  appName: 'Form Dynamic IA',
  version: '1.0.0',
  defaultLanguage: 'es',
  supportedLanguages: ['es', 'en', 'pt', 'fr'],
  features: {
    voiceRecognition: true,
    aiFormGeneration: true,
    multiLanguage: true,
    darkMode: false
  }
};

/**
 * Configuración de límites
 */
export const LIMITS_CONFIG = {
  maxFormFields: 50,
  maxFieldNameLength: 50,
  maxFieldLabelLength: 100,
  maxOptionsPerField: 20,
  maxFormVariants: 5,
  maxRecognitionTime: 60000 // 60 segundos
};

/**
 * Configuración de validación
 */
export const VALIDATION_CONFIG = {
  patterns: {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    url: /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/,
    alphanumeric: /^[a-zA-Z0-9]+$/,
    numeric: /^[0-9]+$/
  },
  messages: {
    required: 'Este campo es requerido',
    email: 'Ingrese un email válido',
    minLength: 'Mínimo {min} caracteres',
    maxLength: 'Máximo {max} caracteres',
    min: 'El valor mínimo es {min}',
    max: 'El valor máximo es {max}',
    pattern: 'El formato no es válido'
  }
};

/**
 * Configuración de UI
 */
export const UI_CONFIG = {
  animations: {
    enabled: true,
    duration: 300
  },
  toast: {
    duration: 3000,
    position: 'bottom-right'
  },
  modal: {
    backdrop: true,
    keyboard: true
  }
};

/**
 * Obtiene un valor de configuración
 */
export function getConfigValue<T>(path: string, defaultValue?: T): T {
  const keys = path.split('.');
  let result: any = APP_CONFIG;

  for (const key of keys) {
    result = result?.[key];
    if (result === undefined) {
      return defaultValue as T;
    }
  }

  return result as T;
}

/**
 * Verifica si una característica está habilitada
 */
export function isFeatureEnabled(feature: keyof typeof APP_CONFIG.features): boolean {
  return APP_CONFIG.features[feature] ?? false;
}