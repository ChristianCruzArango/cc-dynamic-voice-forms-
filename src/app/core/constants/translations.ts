export interface Translations {
  voiceRecognition: {
    pressToSpeak: string;
    listening: string;
    processing: string;
    error: string;
    notSupported: string;
    permissionDenied: string;
    noSpeech: string;
    networkError: string;
    unknownError: string;
  };
  formGenerator: {
    whatDidYouSay: string;
    clear: string;
    generateForm: string;
    generatingForm: string;
    formGenerated: string;
    errorGenerating: string;
  };
}

export const TRANSLATIONS: Record<string, Translations> = {
  'es': {
    voiceRecognition: {
      pressToSpeak: 'Presiona el micrófono para hablar',
      listening: 'Escuchando...',
      processing: 'Procesando...',
      error: 'Error al acceder al micrófono',
      notSupported: 'Tu navegador no soporta reconocimiento de voz',
      permissionDenied: 'Permiso de micrófono denegado',
      noSpeech: 'No se detectó ningún sonido',
      networkError: 'Error de conexión',
      unknownError: 'Error desconocido'
    },
    formGenerator: {
      whatDidYouSay: 'Lo que dijiste:',
      clear: 'Limpiar',
      generateForm: 'Generar formulario',
      generatingForm: 'Generando formulario con IA...',
      formGenerated: 'Formulario generado',
      errorGenerating: 'Error al generar el formulario'
    }
  },
  'en': {
    voiceRecognition: {
      pressToSpeak: 'Press the microphone to speak',
      listening: 'Listening...',
      processing: 'Processing...',
      error: 'Error accessing microphone',
      notSupported: 'Your browser does not support voice recognition',
      permissionDenied: 'Microphone permission denied',
      noSpeech: 'No speech detected',
      networkError: 'Network error',
      unknownError: 'Unknown error'
    },
    formGenerator: {
      whatDidYouSay: 'What you said:',
      clear: 'Clear',
      generateForm: 'Generate form',
      generatingForm: 'Generating form with AI...',
      formGenerated: 'Form generated',
      errorGenerating: 'Error generating form'
    }
  },
  'pt': {
    voiceRecognition: {
      pressToSpeak: 'Pressione o microfone para falar',
      listening: 'Ouvindo...',
      processing: 'Processando...',
      error: 'Erro ao acessar o microfone',
      notSupported: 'Seu navegador não suporta reconhecimento de voz',
      permissionDenied: 'Permissão do microfone negada',
      noSpeech: 'Nenhum som detectado',
      networkError: 'Erro de conexão',
      unknownError: 'Erro desconhecido'
    },
    formGenerator: {
      whatDidYouSay: 'O que você disse:',
      clear: 'Limpar',
      generateForm: 'Gerar formulário',
      generatingForm: 'Gerando formulário com IA...',
      formGenerated: 'Formulário gerado',
      errorGenerating: 'Erro ao gerar formulário'
    }
  },
  'fr': {
    voiceRecognition: {
      pressToSpeak: 'Appuyez sur le microphone pour parler',
      listening: 'Écoute...',
      processing: 'Traitement...',
      error: 'Erreur d\'accès au microphone',
      notSupported: 'Votre navigateur ne prend pas en charge la reconnaissance vocale',
      permissionDenied: 'Permission du microphone refusée',
      noSpeech: 'Aucune parole détectée',
      networkError: 'Erreur réseau',
      unknownError: 'Erreur inconnue'
    },
    formGenerator: {
      whatDidYouSay: 'Ce que vous avez dit:',
      clear: 'Effacer',
      generateForm: 'Générer le formulaire',
      generatingForm: 'Génération du formulaire avec IA...',
      formGenerated: 'Formulaire généré',
      errorGenerating: 'Erreur lors de la génération du formulaire'
    }
  }
};

// Función para obtener el idioma del navegador
export function getBrowserLanguage(): string {
  const lang = navigator.language || (navigator as any).userLanguage || 'en';
  // Tomar solo los primeros 2 caracteres del idioma (es-ES -> es)
  const shortLang = lang.substring(0, 2).toLowerCase();
  // Si el idioma no está soportado, usar inglés por defecto
  return TRANSLATIONS[shortLang] ? shortLang : 'en';
}

// Función para obtener las traducciones del idioma actual
export function getTranslations(lang?: string): Translations {
  const language = lang || getBrowserLanguage();
  return TRANSLATIONS[language] || TRANSLATIONS['en'];
}