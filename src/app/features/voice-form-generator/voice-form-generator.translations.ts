/**
 * Traducciones específicas para el componente VoiceFormGenerator
 */

export interface VoiceFormGeneratorTranslations {
  title: string;
  subtitle: string;
  examplesTitle: string;
  examples: string[];
  buttons: {
    newForm: string;
    addFieldsByVoice: string;
  };
}

export const VOICE_FORM_GENERATOR_TRANSLATIONS: Record<string, VoiceFormGeneratorTranslations> = {
  'es': {
    title: 'Generador de Formularios por Voz',
    subtitle: 'Habla para crear formularios automáticamente',
    examplesTitle: 'Ejemplos de comandos de voz',
    examples: [
      'Crea un formulario de registro con nombre, email y contraseña',
      'Necesito un formulario con 3 campos de tipo select',
      'Genera un formulario de contacto completo',
      'Haz un formulario con fecha de nacimiento y género'
    ],
    buttons: {
      newForm: 'Nuevo formulario',
      addFieldsByVoice: 'Añadir campos por voz'
    }
  },
  'en': {
    title: 'Voice Form Generator',
    subtitle: 'Speak to create forms automatically',
    examplesTitle: 'Voice command examples',
    examples: [
      'Create a registration form with name, email and password',
      'I need a form with 3 select type fields',
      'Generate a complete contact form',
      'Make a form with birth date and gender'
    ],
    buttons: {
      newForm: 'New form',
      addFieldsByVoice: 'Add fields by voice'
    }
  },
  'pt': {
    title: 'Gerador de Formulários por Voz',
    subtitle: 'Fale para criar formulários automaticamente',
    examplesTitle: 'Exemplos de comandos de voz',
    examples: [
      'Crie um formulário de registro com nome, email e senha',
      'Preciso de um formulário com 3 campos do tipo select',
      'Gere um formulário de contato completo',
      'Faça um formulário com data de nascimento e gênero'
    ],
    buttons: {
      newForm: 'Novo formulário',
      addFieldsByVoice: 'Adicionar campos por voz'
    }
  },
  'fr': {
    title: 'Générateur de Formulaires Vocaux',
    subtitle: 'Parlez pour créer des formulaires automatiquement',
    examplesTitle: 'Exemples de commandes vocales',
    examples: [
      'Créez un formulaire d\'inscription avec nom, email et mot de passe',
      'J\'ai besoin d\'un formulaire avec 3 champs de type select',
      'Générez un formulaire de contact complet',
      'Faites un formulaire avec date de naissance et sexe'
    ],
    buttons: {
      newForm: 'Nouveau formulaire',
      addFieldsByVoice: 'Ajouter des champs par voix'
    }
  }
};

/**
 * Obtiene las traducciones del componente para un idioma específico
 */
export function getVoiceFormGeneratorTranslations(language: string): VoiceFormGeneratorTranslations {
  return VOICE_FORM_GENERATOR_TRANSLATIONS[language] || VOICE_FORM_GENERATOR_TRANSLATIONS['es'];
}

/**
 * Obtiene un ejemplo específico por índice e idioma
 */
export function getVoiceExample(language: string, index: number): string {
  const translations = getVoiceFormGeneratorTranslations(language);
  return translations.examples[index - 1] || translations.examples[0];
}

/**
 * Obtiene el título de ejemplos para un idioma específico
 */
export function getExamplesTitle(language: string): string {
  return getVoiceFormGeneratorTranslations(language).examplesTitle;
}

/**
 * Obtiene el título principal para un idioma específico
 */
export function getComponentTitle(language: string): string {
  return getVoiceFormGeneratorTranslations(language).title;
}

/**
 * Obtiene el subtítulo para un idioma específico
 */
export function getComponentSubtitle(language: string): string {
  return getVoiceFormGeneratorTranslations(language).subtitle;
}

/**
 * Obtiene las traducciones de botones para un idioma específico
 */
export function getButtonTranslations(language: string) {
  return getVoiceFormGeneratorTranslations(language).buttons;
}