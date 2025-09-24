import { Component, input, signal, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { FormSchema, FormField, FieldTypesWithOptions, FieldTypes } from '../../core/interfaces/form.interface';
import {
  getBrowserLanguage
} from '../../core/constants/translations';
import {
  getDynamicFormTranslations,
  DynamicFormTranslations
} from './dynamic-form.translations';

@Component({
  selector: 'app-dynamic-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss'
})
export class DynamicFormComponent {
  readonly schema = input.required<FormSchema | null>();
  private fb = inject(FormBuilder);

  form!: FormGroup;
  submittedData = signal<any>(null);
  translations = signal<DynamicFormTranslations>(getDynamicFormTranslations(getBrowserLanguage()));
  currentLanguage = signal<string>(getBrowserLanguage());

  constructor() {
    this.form = this.fb.group({});

    // Effect para reaccionar a cambios en el schema
    effect(() => {
      const currentSchema = this.schema();
      if (currentSchema) {
        this.buildForm();
      }
    });
  }

  private buildForm(): void {
    const group: { [key: string]: FormControl } = {};

    const currentSchema = this.schema();
    if (currentSchema?.fields) {
      currentSchema.fields.forEach(field => {
        const validators = this.getValidators(field);

        if (field.type === FieldTypesWithOptions.CHECKBOX && field.options) {
          group[field.name] = this.fb.control([], validators);
        } else {
          const defaultValue = this.getDefaultValue(field);
          group[field.name] = this.fb.control(defaultValue, validators);
        }
      });
    }

    this.form = this.fb.group(group);
    this.submittedData.set(null);
  }

  private getValidators(field: FormField): any[] {
    const validators = [];

    if (field.required) {
      validators.push(Validators.required);
    }

    if (field.type === FieldTypes.EMAIL) {
      validators.push(Validators.email);
    }

    if (field.validation) {
      if (field.validation.minLength) {
        validators.push(Validators.minLength(field.validation.minLength));
      }
      if (field.validation.maxLength) {
        validators.push(Validators.maxLength(field.validation.maxLength));
      }
      if (field.validation.min) {
        validators.push(Validators.min(field.validation.min));
      }
      if (field.validation.max) {
        validators.push(Validators.max(field.validation.max));
      }
      if (field.validation.pattern) {
        validators.push(Validators.pattern(field.validation.pattern));
      }
    }

    return validators;
  }

  private getDefaultValue(field: FormField): any {
    switch (field.type) {
      case FieldTypes.CHECKBOX:
        return false;
      case FieldTypes.NUMBER:
        return null;
      case FieldTypes.DATE:
        return '';
      default:
        return '';
    }
  }

  checkboxChange(fieldName: string, value: string, event: any): void {
    const checkArray = this.form.get(fieldName);
    if (checkArray) {
      const currentValues = checkArray.value || [];

      if (event.target.checked) {
        checkArray.setValue([...currentValues, value]);
      } else {
        const index = currentValues.indexOf(value);
        if (index > -1) {
          currentValues.splice(index, 1);
          checkArray.setValue(currentValues);
        }
      }
      checkArray.markAsTouched();
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  submit(): void {
    if (this.form.valid) {
      this.submittedData.set(this.form.value);
    } else {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
    }
  }

  reset(): void {
    this.form.reset();
    this.submittedData.set(null);
  }

  closeSubmittedData(): void {
    this.submittedData.set(null);
  }

  getSubmitButtonText(): string {
    return this.translations().buttons.submit;
  }

  getResetButtonText(): string {
    return this.translations().buttons.reset;
  }

  getCloseButtonText(): string {
    return this.translations().buttons.close;
  }

  getSubmittedDataTitle(): string {
    return this.translations().messages.submittedData;
  }

  getNoFieldsMessage(): string {
    return this.translations().messages.noFields;
  }

  getFormWillGenerateMessage(): string {
    return this.translations().messages.formWillGenerate;
  }

  getValidationMessage(field: FormField): string {
    const control = this.form.get(field.name);
    if (!control || !control.errors) return '';

    const translations = this.translations().validation;

    if (control.errors['required']) {
      return translations.required;
    }
    if (control.errors['email']) {
      return translations.email;
    }
    if (control.errors['minlength']) {
      return translations.minLength.replace('{min}', control.errors['minlength'].requiredLength.toString());
    }
    if (control.errors['maxlength']) {
      return translations.maxLength.replace('{max}', control.errors['maxlength'].requiredLength.toString());
    }
    if (control.errors['min']) {
      return translations.min.replace('{min}', control.errors['min'].min.toString());
    }
    if (control.errors['max']) {
      return translations.max.replace('{max}', control.errors['max'].max.toString());
    }
    if (control.errors['pattern']) {
      return translations.pattern;
    }

    return '';
  }
}
