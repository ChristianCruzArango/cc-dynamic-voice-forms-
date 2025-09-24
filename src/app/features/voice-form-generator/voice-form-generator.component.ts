import { Component, OnInit, OnDestroy, signal, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VoiceRecognitionService } from '../../core/services/voice-recognition.service';
import { FormGeneratorService } from '../../core/services/form-generator.service';
import { DynamicFormComponent } from '../dynamic-form/dynamic-form.component';
import { FormSchema } from '../../core/interfaces/form.interface';
import { environment } from '../../../environments/environment';
import {
  getTranslations,
  getBrowserLanguage,
  Translations,
} from '../../core/constants/translations';
import {
  getVoiceFormGeneratorTranslations,
  getVoiceExample,
  VoiceFormGeneratorTranslations,
} from './voice-form-generator.translations';

@Component({
  selector: 'app-voice-form-generator',
  imports: [CommonModule, DynamicFormComponent],
  templateUrl: './voice-form-generator.component.html',
  styleUrl: './voice-form-generator.component.scss',
})
export class VoiceFormGeneratorComponent implements OnInit, OnDestroy {
  voiceService = inject(VoiceRecognitionService);
  private formGenerator = inject(FormGeneratorService);

  generatedForm = signal<FormSchema | null>(null);
  isGenerating = signal(false);
  isSupported = signal(true);
  translations = signal<Translations>(getTranslations());
  componentTranslations = signal<VoiceFormGeneratorTranslations>(
    getVoiceFormGeneratorTranslations(getBrowserLanguage())
  );
  currentLanguage = signal<string>(getBrowserLanguage());

  constructor() {
    effect(() => {
      const transcript = this.voiceService.transcript();
      if (transcript && transcript.trim().length > 0) {
        this.generateFormFromVoice(transcript);
      }
    });

    // Effect para detectar cambios de idioma del servicio de voz
    effect(() => {
      const voiceLang = this.voiceService.getCurrentLanguage();
      if (voiceLang !== this.currentLanguage()) {
        this.currentLanguage.set(voiceLang);
        this.translations.set(getTranslations(voiceLang));
        this.componentTranslations.set(getVoiceFormGeneratorTranslations(voiceLang));
      }
    });
  }

  ngOnInit(): void {
    this.checkBrowserSupport();
  }

  ngOnDestroy(): void {
    this.voiceService.destroy();
  }

  private checkBrowserSupport(): void {
    if (!this.voiceService.isSupported()) {
      this.isSupported.set(false);
      this.voiceService.error.set(this.translations().voiceRecognition.notSupported);
    }
  }

  toggleListening(): void {
    if (!this.isSupported()) return;

    if (this.voiceService.isListeningSignal()) {
      this.voiceService.stopListening();
    } else {
      this.voiceService.startListening();
      this.voiceService.error.set(null);
    }
  }

  private generateFormFromVoice(text: string): void {
    if (!text || text.trim().length < 5) return;

    this.isGenerating.set(true);
    this.voiceService.error.set(null);

    this.formGenerator.generateForm(text).subscribe({
      next: (formSchema) => {
        this.generatedForm.set(formSchema);
        this.isGenerating.set(false);
        this.speak(this.translations().formGenerator.formGenerated);
      },
      error: () => {
        this.voiceService.error.set(this.translations().formGenerator.errorGenerating);
        this.isGenerating.set(false);
        this.speak(this.translations().formGenerator.errorGenerating);
      },
    });
  }

  clearForm(): void {
    this.generatedForm.set(null);
    this.voiceService.transcript.set('');
    this.voiceService.error.set(null);
  }

  private speak(text: string): void {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = environment.speech.synthesisLanguage;
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 0.8;

      window.speechSynthesis.speak(utterance);
    }
  }

  regenerateForm(): void {
    if (this.voiceService.transcript()) {
      this.generateFormFromVoice(this.voiceService.transcript());
    }
  }

  getExamplesTitle(): string {
    return this.componentTranslations().examplesTitle;
  }

  getExample(index: number): string {
    return getVoiceExample(this.currentLanguage(), index);
  }

  getComponentTitle(): string {
    return this.componentTranslations().title;
  }

  getComponentSubtitle(): string {
    return this.componentTranslations().subtitle;
  }

  getNewFormButtonText(): string {
    return this.componentTranslations().buttons.newForm;
  }

  getAddFieldsButtonText(): string {
    return this.componentTranslations().buttons.addFieldsByVoice;
  }
}
