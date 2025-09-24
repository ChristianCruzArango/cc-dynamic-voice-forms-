import { FormSchema, FormField } from '../interfaces/form.interface';

export class FormSchemaModel implements FormSchema {
  fields: FormField[];

  constructor(data: Partial<FormSchema>) {
    this.fields = data.fields || [];
  }

  addField(field: FormField): void {
    this.fields.push(field);
  }

  removeField(fieldName: string): void {
    this.fields = this.fields.filter(f => f.name !== fieldName);
  }

  getField(fieldName: string): FormField | undefined {
    return this.fields.find(f => f.name === fieldName);
  }

  validateSchema(): boolean {
    return this.fields.length > 0 &&
           this.fields.every(field =>
             field.name && field.label && field.type
           );
  }
}