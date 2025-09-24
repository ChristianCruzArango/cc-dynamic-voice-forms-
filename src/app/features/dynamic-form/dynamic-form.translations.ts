/**
 * Traducciones específicas para el componente DynamicForm
 */

export interface DynamicFormTranslations {
  buttons: {
    submit: string;
    reset: string;
    close: string;
  };
  messages: {
    submittedData: string;
    formSubmitted: string;
    fillRequiredFields: string;
    noFields: string;
    formWillGenerate: string;
  };
  validation: {
    required: string;
    email: string;
    minLength: string;
    maxLength: string;
    min: string;
    max: string;
    pattern: string;
  };
}

export const DYNAMIC_FORM_TRANSLATIONS: Record<string, DynamicFormTranslations> = {
  'es': {
    buttons: {
      submit: 'Enviar',
      reset: 'Limpiar',
      close: 'Cerrar'
    },
    messages: {
      submittedData: 'Datos enviados',
      formSubmitted: 'Formulario enviado correctamente',
      fillRequiredFields: 'Por favor, completa todos los campos requeridos',
      noFields: 'No hay campos de formulario para mostrar',
      formWillGenerate: 'El formulario se generará cuando la IA procese tu solicitud'
    },
    validation: {
      required: 'Este campo es requerido',
      email: 'Ingresa un email válido',
      minLength: 'Mínimo {min} caracteres',
      maxLength: 'Máximo {max} caracteres',
      min: 'Valor mínimo: {min}',
      max: 'Valor máximo: {max}',
      pattern: 'Formato inválido'
    }
  },
  'en': {
    buttons: {
      submit: 'Submit',
      reset: 'Reset',
      close: 'Close'
    },
    messages: {
      submittedData: 'Submitted Data',
      formSubmitted: 'Form submitted successfully',
      fillRequiredFields: 'Please fill in all required fields',
      noFields: 'No form fields to display',
      formWillGenerate: 'The form will be generated when AI processes your request'
    },
    validation: {
      required: 'This field is required',
      email: 'Please enter a valid email',
      minLength: 'Minimum {min} characters',
      maxLength: 'Maximum {max} characters',
      min: 'Minimum value: {min}',
      max: 'Maximum value: {max}',
      pattern: 'Invalid format'
    }
  },
  'pt': {
    buttons: {
      submit: 'Enviar',
      reset: 'Limpar',
      close: 'Fechar'
    },
    messages: {
      submittedData: 'Dados Enviados',
      formSubmitted: 'Formulário enviado com sucesso',
      fillRequiredFields: 'Por favor, preencha todos os campos obrigatórios',
      noFields: 'Nenhum campo de formulário para exibir',
      formWillGenerate: 'O formulário será gerado quando a IA processar sua solicitação'
    },
    validation: {
      required: 'Este campo é obrigatório',
      email: 'Digite um email válido',
      minLength: 'Mínimo {min} caracteres',
      maxLength: 'Máximo {max} caracteres',
      min: 'Valor mínimo: {min}',
      max: 'Valor máximo: {max}',
      pattern: 'Formato inválido'
    }
  },
  'fr': {
    buttons: {
      submit: 'Envoyer',
      reset: 'Réinitialiser',
      close: 'Fermer'
    },
    messages: {
      submittedData: 'Données Soumises',
      formSubmitted: 'Formulaire soumis avec succès',
      fillRequiredFields: 'Veuillez remplir tous les champs obligatoires',
      noFields: 'Aucun champ de formulaire à afficher',
      formWillGenerate: 'Le formulaire sera généré lorsque l\'IA traitera votre demande'
    },
    validation: {
      required: 'Ce champ est requis',
      email: 'Veuillez entrer un email valide',
      minLength: 'Minimum {min} caractères',
      maxLength: 'Maximum {max} caractères',
      min: 'Valeur minimum: {min}',
      max: 'Valeur maximum: {max}',
      pattern: 'Format invalide'
    }
  }
};

/**
 * Obtiene las traducciones del componente para un idioma específico
 */
export function getDynamicFormTranslations(language: string): DynamicFormTranslations {
  return DYNAMIC_FORM_TRANSLATIONS[language] || DYNAMIC_FORM_TRANSLATIONS['es'];
}

/**
 * Obtiene las traducciones de botones para un idioma específico
 */
export function getButtonTranslations(language: string) {
  return getDynamicFormTranslations(language).buttons;
}

/**
 * Obtiene las traducciones de mensajes para un idioma específico
 */
export function getMessageTranslations(language: string) {
  return getDynamicFormTranslations(language).messages;
}

/**
 * Obtiene las traducciones de validación para un idioma específico
 */
export function getValidationTranslations(language: string) {
  return getDynamicFormTranslations(language).validation;
}