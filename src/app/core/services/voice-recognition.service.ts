import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { getTranslations, getBrowserLanguage, Translations } from '../constants/translations';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

@Injectable({
  providedIn: 'root'
})
export class VoiceRecognitionService {
  private recognition: any;
  private isListening = false;
  private translations: Translations;
  private currentLanguage: string;

  transcript = signal<string>('');
  status = signal<string>('');
  error = signal<string | null>(null);
  isListeningSignal = signal<boolean>(false);

  constructor() {
    this.currentLanguage = getBrowserLanguage();
    this.translations = getTranslations(this.currentLanguage);
    this.status.set(this.translations.voiceRecognition.pressToSpeak);
    this.initializeRecognition();
  }

  private initializeRecognition(): void {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      return;
    }

    this.recognition = new SpeechRecognitionAPI();
    this.setupRecognition();
  }

  private setupRecognition(): void {
    if (!this.recognition) return;

    // Configuración del reconocimiento multilenguaje
    this.recognition.continuous = environment.speech.continuous;
    this.recognition.interimResults = environment.speech.interimResults;

    // Configurar idioma principal con respaldo multilenguaje
    const supportedLanguages = this.getRecognitionLanguages();
    this.recognition.lang = supportedLanguages.join(','); // Soporte multilenguaje
    this.recognition.maxAlternatives = 3; // Aumentar alternativas para mejor detección

    // Configuración adicional para mejor reconocimiento
    if (this.recognition.serviceURI !== undefined) {
      this.recognition.serviceURI = null; // Usar servicio local del navegador
    }

    // Cuando se obtienen resultados
    this.recognition.onresult = (event: any) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      if (finalTranscript) {
        // Detectar idioma automáticamente del texto transcrito
        const detectedLang = this.detectLanguage(finalTranscript);
        if (detectedLang !== this.currentLanguage) {
          this.currentLanguage = detectedLang;
          this.translations = getTranslations(this.currentLanguage);
        }

        this.transcript.set(finalTranscript);
        this.status.set(this.translations.voiceRecognition.processing);
      } else if (interimTranscript) {
        this.status.set(`${this.translations.voiceRecognition.listening} ${interimTranscript}`);
      }
    };

    // Cuando empieza a escuchar
    this.recognition.onstart = () => {
      this.isListening = true;
      this.isListeningSignal.set(true);
      this.status.set(this.translations.voiceRecognition.listening);
    };

    // Cuando termina de escuchar
    this.recognition.onend = () => {
      this.isListening = false;
      this.isListeningSignal.set(false);
      this.status.set(this.translations.voiceRecognition.pressToSpeak);
    };

    // Cuando hay un error
    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      this.isListeningSignal.set(false);
      let errorMessage = this.translations.voiceRecognition.error;

      switch(event.error) {
        case 'no-speech':
          errorMessage = this.translations.voiceRecognition.noSpeech;
          break;
        case 'audio-capture':
          errorMessage = this.translations.voiceRecognition.error;
          break;
        case 'not-allowed':
          errorMessage = this.translations.voiceRecognition.permissionDenied;
          break;
        case 'network':
          errorMessage = this.translations.voiceRecognition.networkError;
          break;
      }

      this.error.set(errorMessage);
    };

    // Cuando no detecta voz por un tiempo
    this.recognition.onspeechend = () => {
      this.status.set(this.translations.voiceRecognition.processing);
    };
  }

  /**
   * Inicia el reconocimiento de voz
   */
  startListening(): void {
    if (!this.recognition) {
      this.error.set(this.translations.voiceRecognition.notSupported);
      return;
    }

    if (this.isListening) {
      this.stopListening();
      return;
    }

    try {
      this.recognition.start();
    } catch (error) {
      this.error.set('Error al iniciar reconocimiento');
    }
  }

  /**
   * Detiene el reconocimiento de voz
   */
  stopListening(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }


  /**
   * Verifica si el reconocimiento está activo
   */
  getIsListening(): boolean {
    return this.isListening;
  }

  /**
   * Verifica si el navegador soporta reconocimiento de voz
   */
  isSupported(): boolean {
    return !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  /**
   * Obtiene los idiomas para reconocimiento de voz multilenguaje
   */
  private getRecognitionLanguages(): string[] {
    // Idiomas soportados con sus variantes regionales
    const supportedLanguages = [
      'es-ES', 'es-MX', 'es-AR', 'es-CO', // Español
      'en-US', 'en-GB', 'en-AU', 'en-CA', // Inglés
      'pt-BR', 'pt-PT', // Portugués
      'fr-FR', 'fr-CA', // Francés
    ];

    // Obtener idioma del navegador
    const browserLang = navigator.language || navigator.languages?.[0] || 'en-US';
    const shortLang = browserLang.substring(0, 2).toLowerCase();

    // Priorizar idioma del navegador pero mantener soporte multilenguaje
    const prioritizedLanguages: string[] = [];

    // Agregar idioma del navegador primero
    if (supportedLanguages.includes(browserLang)) {
      prioritizedLanguages.push(browserLang);
    }

    // Agregar otras variantes del mismo idioma
    supportedLanguages
      .filter(lang => lang.startsWith(shortLang) && lang !== browserLang)
      .forEach(lang => prioritizedLanguages.push(lang));

    // Agregar idiomas principales como respaldo
    ['en-US', 'es-ES', 'pt-BR', 'fr-FR']
      .filter(lang => !prioritizedLanguages.includes(lang))
      .forEach(lang => prioritizedLanguages.push(lang));

    return prioritizedLanguages;
  }

  /**
   * Detecta automáticamente el idioma del texto transcrito
   */
  private detectLanguage(text: string): string {
    // Palabras clave por idioma para detección automática
    const languageKeywords: Record<string, string[]> = {
      'es': ['crear', 'formulario', 'campo', 'nombre', 'email', 'contraseña', 'generar', 'necesito', 'hacer', 'quiero'],
      'en': ['create', 'form', 'field', 'name', 'email', 'password', 'generate', 'need', 'make', 'want'],
      'pt': ['criar', 'formulário', 'campo', 'nome', 'senha', 'gerar', 'preciso', 'fazer', 'quero'],
      'fr': ['créer', 'formulaire', 'champ', 'nom', 'mot', 'générer', 'besoin', 'faire', 'veux']
    };

    const textLower = text.toLowerCase();
    const scores: Record<string, number> = {};

    // Calcular puntuación para cada idioma
    Object.entries(languageKeywords).forEach(([lang, keywords]) => {
      scores[lang] = keywords.filter(keyword => textLower.includes(keyword)).length;
    });

    // Encontrar el idioma con mayor puntuación
    const detectedLang = Object.entries(scores).reduce((a, b) => scores[a[0]] > scores[b[0]] ? a : b)[0];

    // Solo cambiar si hay una detección clara
    if (scores[detectedLang] > 0 && detectedLang !== this.currentLanguage) {
      return detectedLang;
    }

    return this.currentLanguage;
  }

  /**
   * Cambia el idioma del reconocimiento y actualiza las traducciones
   */
  setLanguage(lang: string): void {
    this.currentLanguage = lang.substring(0, 2).toLowerCase();
    this.translations = getTranslations(this.currentLanguage);

    if (this.recognition) {
      // Reconfigurar con el nuevo idioma como prioridad
      const supportedLanguages = this.getRecognitionLanguages();
      this.recognition.lang = supportedLanguages.join(',');
    }

    // Actualizar el mensaje de estado si no está escuchando
    if (!this.isListening) {
      this.status.set(this.translations.voiceRecognition.pressToSpeak);
    }
  }

  /**
   * Obtiene los idiomas soportados
   */
  getSupportedLanguages(): string[] {
    return ['es', 'en', 'pt', 'fr'];
  }

  /**
   * Obtiene el idioma actual
   */
  getCurrentLanguage(): string {
    return this.currentLanguage;
  }

  /**
   * Limpia los recursos
   */
  destroy(): void {
    this.stopListening();
  }
}
