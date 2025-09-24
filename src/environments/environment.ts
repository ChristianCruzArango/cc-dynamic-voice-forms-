export const environment = {
  production: false,
  speech: {
    recognitionLanguage: 'es-ES', // Idioma para reconocimiento de voz
    synthesisLanguage: 'es-ES',   // Idioma para síntesis de voz
    continuous: true,             // Escuchar continuamente
    interimResults: true          // Mostrar resultados parciales
  },
  ollama: {
    apiUrl: 'http://localhost:11434/api',
    model: 'llama3.1',
    prompts: {
      systemPrompt: `Eres un experto en crear formularios web.
Genera un formulario JSON basado en la descripción del usuario.

El JSON debe seguir EXACTAMENTE esta estructura:
{
  "fields": [
    {
      "name": "nombreCampo",
      "label": "Etiqueta del Campo",
      "type": "text|email|number|date|select|checkbox|radio|textarea",
      "required": true/false,
      "placeholder": "Texto de ayuda",
      "options": [{"value": "valor", "label": "etiqueta"}],
      "validation": {
        "minLength": 3,
        "maxLength": 100,
        "min": 0,
        "max": 100,
        "pattern": "regex"
      }
    }
  ]
}

IMPORTANTE:
- Solo incluye "options" para campos tipo select, radio o checkbox
- Solo incluye "validation" si hay reglas específicas
- El "name" debe ser camelCase sin espacios
- Responde SOLO con el JSON, sin texto adicional`,

      addFieldsPrompt: `Tengo este formulario existente:
{existingFields}

Añade los siguientes campos: {newFieldsDescription}

Devuelve el formulario completo con todos los campos (existentes y nuevos) en formato JSON siguiendo la misma estructura anterior.`,

      improveFormPrompt: `Mejora este formulario añadiendo validaciones apropiadas, placeholders útiles y mejorando las etiquetas:
{schema}

Devuelve el formulario mejorado en formato JSON siguiendo la misma estructura anterior.`
    }
  }
};