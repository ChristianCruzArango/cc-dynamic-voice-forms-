import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { FormSchema, VALID_FIELD_TYPES, ValidationProperty, VALIDATION_TYPES, FIELD_TYPES_WITH_OPTIONS } from '../interfaces/form.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FormGeneratorService {
  private http = inject(HttpClient);
  private apiUrl = environment.ollama.apiUrl;
  private model = environment.ollama.model;
  private prompts = environment.ollama.prompts;

  /**
   * Genera un formulario basado en una descripción en lenguaje natural
   * @param description - Descripción del formulario a generar
   * @returns Observable con el esquema del formulario
   */
  generateForm(description: string): Observable<FormSchema> {
    const prompt = this.buildPrompt(description);

    return this.http.post<any>(`${this.apiUrl}/generate`, {
      model: this.model,
      prompt: prompt,
      stream: false,
      format: 'json'
    }).pipe(
      map(response => this.parseResponse(response.response))
    );
  }

  /**
   * Genera múltiples variantes de formularios
   */
  generateFormVariants(description: string, variants: number = 3): Observable<FormSchema[]> {
    const observables: Observable<FormSchema>[] = [];
    for (let i = 0; i < variants; i++) {
      observables.push(this.generateForm(`${description} (variante ${i + 1})`));
    }
    return new Observable(observer => {
      Promise.all(observables.map(p => new Promise<FormSchema>((resolve, reject) => {
        p.subscribe({
          next: value => resolve(value),
          error: err => reject(err)
        });
      })))
        .then(results => {
          observer.next(results.filter(r => r !== null) as FormSchema[]);
          observer.complete();
        })
        .catch(error => observer.error(error));
    });
  }

  /**
   * Añade campos a un formulario existente
   */
  addFieldsToForm(existingSchema: FormSchema, newFieldsDescription: string): Observable<FormSchema> {
    const currentFields = JSON.stringify(existingSchema.fields);
    const prompt = this.prompts.addFieldsPrompt
      .replace('{existingFields}', currentFields)
      .replace('{newFieldsDescription}', newFieldsDescription);

    return this.http.post<any>(`${this.apiUrl}/generate`, {
      model: this.model,
      prompt: this.buildPrompt(prompt),
      stream: false,
      format: 'json'
    }).pipe(
      map(response => this.parseResponse(response.response))
    );
  }

  /**
   * Valida y mejora un esquema de formulario
   */
  improveFormSchema(schema: FormSchema): Observable<FormSchema> {
    const prompt = this.prompts.improveFormPrompt
      .replace('{schema}', JSON.stringify(schema));

    return this.http.post<any>(`${this.apiUrl}/generate`, {
      model: this.model,
      prompt: this.buildPrompt(prompt),
      stream: false,
      format: 'json'
    }).pipe(
      map(response => this.parseResponse(response.response))
    );
  }

  private buildPrompt(description: string): string {
    return `${this.prompts.systemPrompt}

Descripción del formulario a generar: ${description}`;
  }

  private parseResponse(response: string): FormSchema {
    try {
      // Intentar extraer JSON de la respuesta
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return this.validateAndCleanSchema(parsed);
      }

      // Si no hay JSON, intentar parsear directamente
      return this.validateAndCleanSchema(JSON.parse(response));
    } catch (error) {

      // Retornar un formulario básico por defecto
      return {
        fields: [
          {
            name: 'defaultField',
            label: 'Campo por defecto',
            type: 'text',
            required: false,
            placeholder: 'Ingrese un valor'
          }
        ]
      };
    }
  }

  private validateAndCleanSchema(data: any): FormSchema {
    if (!data.fields || !Array.isArray(data.fields)) {
      throw new Error('Invalid schema structure');
    }

    const cleanedFields = data.fields.map((field: any) => {
      const cleanField: any = {
        name: this.sanitizeName(field.name || 'field'),
        label: field.label || 'Campo',
        type: this.validateFieldType(field.type),
        required: !!field.required
      };

      if (field.placeholder) {
        cleanField.placeholder = field.placeholder;
      }

      if (FIELD_TYPES_WITH_OPTIONS.includes(cleanField.type) && field.options) {
        cleanField.options = this.validateOptions(field.options);
      }

      if (field.validation) {
        cleanField.validation = this.validateValidation(field.validation);
      }

      return cleanField;
    });

    return { fields: cleanedFields };
  }

  private sanitizeName(name: string): string {
    return name.replace(/[^a-zA-Z0-9]/g, '').replace(/^[0-9]/, 'field$&');
  }

  private validateFieldType(type: string): string {
    return VALID_FIELD_TYPES.includes(type as any) ? type : 'text';
  }

  private validateOptions(options: any[]): any[] {
    if (!Array.isArray(options)) return [];

    return options.map(opt => ({
      value: String(opt.value || ''),
      label: String(opt.label || opt.value || 'Opción')
    }));
  }

  private validateValidation(validation: any): any {
    const cleaned: any = {};

    Object.values(ValidationProperty).forEach(property => {
      const expectedType = VALIDATION_TYPES[property as ValidationProperty];
      const value = validation[property];

      if (typeof value === expectedType) {
        cleaned[property] = value;
      }
    });

    return Object.keys(cleaned).length > 0 ? cleaned : undefined;
  }
}
