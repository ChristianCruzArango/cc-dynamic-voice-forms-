export interface FormSchema {
  fields: FormField[];
}

export interface FormField {
  name: string;
  label: string;
  type: FormFieldType;
  required?: boolean;
  placeholder?: string;
  options?: SelectOption[];
  validation?: FormValidation;
}

export type FormFieldType =
  | 'text'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'textarea'
  | 'number'
  | 'email'
  | 'date';

export const VALID_FIELD_TYPES: FormFieldType[] = [
  'text',
  'email',
  'number',
  'date',
  'select',
  'checkbox',
  'radio',
  'textarea'
];

export enum FieldTypesWithOptions {
  SELECT = 'select',
  RADIO = 'radio',
  CHECKBOX = 'checkbox'
}

export enum FieldTypes {
  TEXT = 'text',
  EMAIL = 'email',
  NUMBER = 'number',
  DATE = 'date',
  TEXTAREA = 'textarea',
  SELECT = 'select',
  CHECKBOX = 'checkbox',
  RADIO = 'radio'
}

export const FIELD_TYPES_WITH_OPTIONS: FormFieldType[] = [
  FieldTypesWithOptions.SELECT,
  FieldTypesWithOptions.RADIO,
  FieldTypesWithOptions.CHECKBOX
];

export interface SelectOption {
  value: string;
  label: string;
}

export interface FormValidation {
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
}

export enum ValidationProperty {
  MIN_LENGTH = 'minLength',
  MAX_LENGTH = 'maxLength',
  MIN = 'min',
  MAX = 'max',
  PATTERN = 'pattern'
}

export const VALIDATION_TYPES: Record<ValidationProperty, 'number' | 'string'> = {
  [ValidationProperty.MIN_LENGTH]: 'number',
  [ValidationProperty.MAX_LENGTH]: 'number',
  [ValidationProperty.MIN]: 'number',
  [ValidationProperty.MAX]: 'number',
  [ValidationProperty.PATTERN]: 'string'
};