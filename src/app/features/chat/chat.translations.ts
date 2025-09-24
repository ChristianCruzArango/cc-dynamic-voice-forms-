/**
 * Traducciones específicas para el componente Chat
 */

export interface ChatTranslations {
  welcomeMessage: string;
  placeholder: string;
  sendButton: string;
  modelLabel: string;
  loading: string;
  title: string;
  userLabel: string;
  assistantLabel: string;
  formGeneratedTitle: string;
  quickSuggestions: string;
  messages: {
    formGenerated: string;
    connectionError: string;
    clearChat: string;
  };
  suggestions: {
    contact: string;
    cascade: string;
    registration: string;
    survey: string;
  };
  examples: {
    basic: string;
    select: string;
    complete: string;
  };
}

export const CHAT_TRANSLATIONS: Record<string, ChatTranslations> = {
  'es': {
    welcomeMessage: '¡Hola! Soy tu asistente de IA para crear formularios. Puedes pedirme que cree formularios con diferentes tipos de campos. Por ejemplo:\n\n• "Crea un formulario con nombre, email y país"\n• "Crea un formulario con 3 campos de tipo select"\n• "Crea un formulario de registro completo"',
    placeholder: 'Escribe tu mensaje aquí...',
    sendButton: 'Enviar',
    modelLabel: 'Modelo:',
    loading: 'Generando respuesta...',
    title: 'Chat con IA - Generador de Formularios',
    userLabel: 'Tú',
    assistantLabel: 'Asistente IA',
    formGeneratedTitle: 'Formulario Generado:',
    quickSuggestions: 'Sugerencias rápidas:',
    messages: {
      formGenerated: 'He generado el formulario según tu solicitud:',
      connectionError: '❌ Error: No se pudo conectar con Ollama. Asegúrate de que Ollama esté ejecutándose en http://localhost:11434',
      clearChat: 'Limpiar chat'
    },
    suggestions: {
      contact: '📝 Formulario de contacto',
      cascade: '📍 Selects en cascada',
      registration: '👤 Registro completo',
      survey: '📊 Encuesta'
    },
    examples: {
      basic: 'Crea un formulario con nombre, email y país',
      select: 'Crea un formulario con 3 campos de tipo select',
      complete: 'Crea un formulario de registro completo'
    }
  },
  'en': {
    welcomeMessage: 'Hello! I am your AI assistant for creating forms. You can ask me to create forms with different types of fields. For example:\n\n• "Create a form with name, email and country"\n• "Create a form with 3 select type fields"\n• "Create a complete registration form"',
    placeholder: 'Type your message here...',
    sendButton: 'Send',
    modelLabel: 'Model:',
    loading: 'Generating response...',
    title: 'AI Chat - Form Generator',
    userLabel: 'You',
    assistantLabel: 'AI Assistant',
    formGeneratedTitle: 'Generated Form:',
    quickSuggestions: 'Quick suggestions:',
    messages: {
      formGenerated: 'I have generated the form according to your request:',
      connectionError: '❌ Error: Could not connect to Ollama. Make sure Ollama is running at http://localhost:11434',
      clearChat: 'Clear chat'
    },
    suggestions: {
      contact: '📝 Contact form',
      cascade: '📍 Cascading selects',
      registration: '👤 Full registration',
      survey: '📊 Survey'
    },
    examples: {
      basic: 'Create a form with name, email and country',
      select: 'Create a form with 3 select type fields',
      complete: 'Create a complete registration form'
    }
  },
  'pt': {
    welcomeMessage: 'Olá! Sou seu assistente de IA para criar formulários. Você pode me pedir para criar formulários com diferentes tipos de campos. Por exemplo:\n\n• "Crie um formulário com nome, email e país"\n• "Crie um formulário com 3 campos do tipo select"\n• "Crie um formulário de registro completo"',
    placeholder: 'Digite sua mensagem aqui...',
    sendButton: 'Enviar',
    modelLabel: 'Modelo:',
    loading: 'Gerando resposta...',
    title: 'Chat com IA - Gerador de Formulários',
    userLabel: 'Você',
    assistantLabel: 'Assistente IA',
    formGeneratedTitle: 'Formulário Gerado:',
    quickSuggestions: 'Sugestões rápidas:',
    messages: {
      formGenerated: 'Gerei o formulário de acordo com sua solicitação:',
      connectionError: '❌ Erro: Não foi possível conectar ao Ollama. Certifique-se de que o Ollama esteja executando em http://localhost:11434',
      clearChat: 'Limpar chat'
    },
    suggestions: {
      contact: '📝 Formulário de contato',
      cascade: '📍 Selects em cascata',
      registration: '👤 Registro completo',
      survey: '📊 Pesquisa'
    },
    examples: {
      basic: 'Crie um formulário com nome, email e país',
      select: 'Crie um formulário com 3 campos do tipo select',
      complete: 'Crie um formulário de registro completo'
    }
  },
  'fr': {
    welcomeMessage: 'Bonjour ! Je suis votre assistant IA pour créer des formulaires. Vous pouvez me demander de créer des formulaires avec différents types de champs. Par exemple:\n\n• "Créez un formulaire avec nom, email et pays"\n• "Créez un formulaire avec 3 champs de type select"\n• "Créez un formulaire d\'inscription complet"',
    placeholder: 'Tapez votre message ici...',
    sendButton: 'Envoyer',
    modelLabel: 'Modèle:',
    loading: 'Génération de la réponse...',
    title: 'Chat IA - Générateur de Formulaires',
    userLabel: 'Vous',
    assistantLabel: 'Assistant IA',
    formGeneratedTitle: 'Formulaire Généré:',
    quickSuggestions: 'Suggestions rapides:',
    messages: {
      formGenerated: 'J\'ai généré le formulaire selon votre demande:',
      connectionError: '❌ Erreur: Impossible de se connecter à Ollama. Assurez-vous qu\'Ollama fonctionne sur http://localhost:11434',
      clearChat: 'Effacer le chat'
    },
    suggestions: {
      contact: '📝 Formulaire de contact',
      cascade: '📍 Sélections en cascade',
      registration: '👤 Inscription complète',
      survey: '📊 Sondage'
    },
    examples: {
      basic: 'Créez un formulaire avec nom, email et pays',
      select: 'Créez un formulaire avec 3 champs de type select',
      complete: 'Créez un formulaire d\'inscription complet'
    }
  }
};

/**
 * Obtiene las traducciones del componente para un idioma específico
 */
export function getChatTranslations(language: string): ChatTranslations {
  return CHAT_TRANSLATIONS[language] || CHAT_TRANSLATIONS['es'];
}

/**
 * Obtiene el mensaje de bienvenida para un idioma específico
 */
export function getWelcomeMessage(language: string): string {
  return getChatTranslations(language).welcomeMessage;
}

/**
 * Obtiene el placeholder para un idioma específico
 */
export function getPlaceholder(language: string): string {
  return getChatTranslations(language).placeholder;
}

/**
 * Obtiene el texto del botón enviar para un idioma específico
 */
export function getSendButtonText(language: string): string {
  return getChatTranslations(language).sendButton;
}