# Form Dynamic IA

[Español](#español) | [English](#english)

---

## English

An Angular application that generates dynamic forms using artificial intelligence. Users can describe the form they need using their voice, and the AI will generate it automatically. Works with any LLM (Large Language Model) including Ollama, OpenAI, Claude, and others.

## 🎥 Demo Video

[![Form Dynamic IA - Demo](https://img.youtube.com/vi/6eLFuzkNyBE/0.jpg)](https://youtu.be/6eLFuzkNyBE)

**[Watch the demo on YouTube](https://youtu.be/6eLFuzkNyBE)**

### Features

- **Voice Generation**: Speak to describe the form you need
- **Flexible AI Backend**: Compatible with any LLM (Ollama, OpenAI, Claude, etc.)
- **Dynamic Forms**: Automatically generates fields, validations, and options
- **Multi-language Support**: Spanish, English, Portuguese, and French
- **Automatic Language Detection**: Automatically detects and switches language based on speech
- **Multi-language Voice Recognition**: Understands commands in multiple languages simultaneously
- **Modern Architecture**: Angular 18+ with standalone components and signals
- **Real-time Voice Recognition**: Instant voice-to-text conversion with language detection
- **Audio Feedback**: Voice synthesis for responses in the detected language
- **Responsive Design**: Works on desktop and mobile devices


### Installation

#### 1. Install and configure Ollama with Docker

```bash
# Download and run Ollama
docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama

# Download the llama3.1 model
docker exec -it ollama ollama pull llama3.1

# Verify installed models
docker exec -it ollama ollama list
```


#### 3. Verify configuration

- Application: `http://localhost:4200`
- Ollama API: `http://localhost:11434`

### How to Use

#### 1. Access the application
Open your browser and navigate to `http://localhost:4200`

#### 2. Allow microphone access
The browser will request microphone permissions. Accept to use voice features.

#### 3. Use voice commands
Click the microphone button and say a command:

##### Example commands (English):
- "Create a registration form with name, email, and password"
- "I need a form with 3 select type fields"
- "Generate a contact form with name, email, phone, and message"
- "Make a form with birth date and gender"
- "Create a survey form with 5 radio type questions"

##### Example commands (Spanish):
- "Crea un formulario de registro con nombre, email y contraseña"
- "Necesito un formulario con 3 campos de tipo select"
- "Genera un formulario de contacto con nombre, email, teléfono y mensaje"
- "Haz un formulario con fecha de nacimiento y género"
- "Crea un formulario de encuesta con 5 preguntas de tipo radio"

**Note**: The system automatically detects the language you're speaking and adapts the interface accordingly. You can switch between languages seamlessly during use.

#### 4. Result
The AI will process your command and automatically generate a functional form with:
- Appropriate fields based on your description
- Automatic validations
- Professional styling
- Full functionality

### Supported Field Types

- **text** - Simple text fields
- **email** - Email fields with validation
- **number** - Numeric fields
- **date** - Date selectors
- **textarea** - Multi-line text areas
- **select** - Dropdown lists
- **checkbox** - Checkboxes
- **radio** - Radio buttons

### Project Structure

```
src/app/
├── core/
│   ├── config/             # Centralized configurations
│   ├── constants/          # Constants and translations
│   ├── enums/             # Enumerations
│   ├── interfaces/        # TypeScript interfaces
│   ├── models/           # Data models
│   └── services/         # Services (Ollama, Voice, etc.)
├── features/
│   ├── voice-form-generator/   # Main voice component
│   ├── dynamic-form/           # Dynamic form component
│   └── chat/                  # AI chat interface
└── environments/         # Environment configurations
```

### Configuration

#### Change AI Model
Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  ollama: {
    apiUrl: 'http://localhost:11434/api',
    model: 'llama3.1'  // Change model here
  }
};
```

#### Available Models
You can use different Ollama models:
```bash
# Download other models
docker exec -it ollama ollama pull mistral
docker exec -it ollama ollama pull codellama
docker exec -it ollama ollama pull llama2
```

#### Language Configuration
The system automatically detects the browser language. To add more languages, edit:
- `src/app/core/constants/translations.ts`

### Useful Commands

#### Docker/Ollama
```bash
# Start Ollama
docker start ollama

# Stop Ollama
docker stop ollama

# View Ollama logs
docker logs ollama

# Access container
docker exec -it ollama bash
```

### Required Permissions

- **Microphone**: For voice recognition
- **Notifications** (optional): For system alerts

### Troubleshooting

#### Ollama not responding
```bash
# Verify Ollama is running
docker ps | grep ollama

# Check API
curl http://localhost:11434/api/tags
```

#### Microphone error
1. Check browser permissions
2. Ensure using HTTPS or localhost
3. Verify microphone works in other applications

#### AI not generating forms
1. Verify Ollama has the model downloaded
2. Check browser console for errors
3. Speak clearly and use descriptive commands

### Advanced Examples

#### Complex Form
**Command**: "Create an employee form with full name, corporate email, department as select with sales marketing and development options, start date, salary as number, and checkbox to accept terms"

#### Survey Form
**Command**: "Generate a satisfaction survey with 5 radio type questions with options very bad bad regular good excellent"


### API Documentation

The application exposes several services:

- **VoiceRecognitionService**: Handles voice input
- **FormGeneratorService**: Generates forms from descriptions
- **OllamaService**: Communicates with any LLM API (adaptable to different AI services)

## Español

Una aplicación Angular que genera formularios dinámicos mediante inteligencia artificial. Los usuarios pueden describir con su voz el formulario que necesitan y la IA lo generará automáticamente. Funciona con cualquier LLM (Modelo de Lenguaje Grande) incluyendo Ollama, OpenAI, Claude, y otros.

## 🎥 Video de Demostración

[![Form Dynamic IA - Demo](https://img.youtube.com/vi/6eLFuzkNyBE/0.jpg)](https://youtu.be/6eLFuzkNyBE)

**[Ver la demostración en YouTube](https://youtu.be/6eLFuzkNyBE)**

### Características

- **Generación por voz**: Habla para describir el formulario que necesitas
- **Backend de IA flexible**: Compatible con cualquier LLM (Ollama, OpenAI, Claude, etc.)
- **Formularios dinámicos**: Genera automáticamente campos, validaciones y opciones
- **Soporte multi-idioma**: Español, inglés, portugués y francés
- **Detección automática de idioma**: Detecta y cambia automáticamente el idioma según tu voz
- **Reconocimiento multilenguaje**: Entiende comandos en múltiples idiomas simultáneamente
- **Arquitectura moderna**: Angular 18+ con componentes standalone y signals
- **Reconocimiento de voz en tiempo real**: Conversión instantánea de voz a texto con detección de idioma
- **Retroalimentación auditiva**: Síntesis de voz para respuestas en el idioma detectado
- **Diseño responsivo**: Funciona en escritorio y dispositivos móviles


### Installation

#### 1. Install and configure Ollama with Docker

```bash
# Download and run Ollama
docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama

# Download the llama3.1 model
docker exec -it ollama ollama pull llama3.1

# Verify installed models
docker exec -it ollama ollama list
```


#### 3. Verify configuration

- Application: `http://localhost:4200`
- Ollama API: `http://localhost:11434`

### How to Use

#### 1. Access the application
Open your browser and navigate to `http://localhost:4200`

#### 2. Allow microphone access
The browser will request microphone permissions. Accept to use voice features.

#### 3. Use voice commands
Click the microphone button and say a command:

##### Example commands (Spanish):
- "Crea un formulario de registro con nombre, email y contraseña"
- "Necesito un formulario con 3 campos de tipo select"
- "Genera un formulario de contacto con nombre, email, teléfono y mensaje"
- "Haz un formulario con fecha de nacimiento y género"
- "Crea un formulario de encuesta con 5 preguntas de tipo radio"

##### Example commands (English):
- "Create a registration form with name, email, and password"
- "I need a form with 3 select type fields"
- "Generate a contact form with name, email, phone, and message"
- "Make a form with birth date and gender"
- "Create a survey form with 5 radio type questions"

**Note**: The system automatically detects the language you're speaking and adapts the interface accordingly. You can switch between languages seamlessly during use.

#### 4. Result
The AI will process your command and automatically generate a functional form with:
- Appropriate fields based on your description
- Automatic validations
- Professional styling
- Full functionality

### Supported Field Types

- **text** - Simple text fields
- **email** - Email fields with validation
- **number** - Numeric fields
- **date** - Date selectors
- **textarea** - Multi-line text areas
- **select** - Dropdown lists
- **checkbox** - Checkboxes
- **radio** - Radio buttons

### Project Structure

```
src/app/
├── core/
│   ├── config/             # Centralized configurations
│   ├── constants/          # Constants and translations
│   ├── enums/             # Enumerations
│   ├── interfaces/        # TypeScript interfaces
│   ├── models/           # Data models
│   └── services/         # Services (Ollama, Voice, etc.)
├── features/
│   ├── voice-form-generator/   # Main voice component
│   ├── dynamic-form/           # Dynamic form component
│   └── chat/                  # AI chat interface
└── environments/         # Environment configurations
```

### Configuration

#### Change AI Model
Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  ollama: {
    apiUrl: 'http://localhost:11434/api',
    model: 'llama3.1'  // Change model here
  }
};
```

#### Available Models
You can use different Ollama models:
```bash
# Download other models
docker exec -it ollama ollama pull mistral
docker exec -it ollama ollama pull codellama
docker exec -it ollama ollama pull llama2
```

#### Language Configuration
The system automatically detects the browser language. To add more languages, edit:
- `src/app/core/constants/translations.ts`

### Useful Commands

#### Docker/Ollama
```bash
# Start Ollama
docker start ollama

# Stop Ollama
docker stop ollama

# View Ollama logs
docker logs ollama

# Access container
docker exec -it ollama bash
```


### Required Permissions

- **Microphone**: For voice recognition
- **Notifications** (optional): For system alerts

### Troubleshooting

#### Ollama not responding
```bash
# Verify Ollama is running
docker ps | grep ollama

# Check API
curl http://localhost:11434/api/tags
```

#### Microphone error
1. Check browser permissions
2. Ensure using HTTPS or localhost
3. Verify microphone works in other applications

#### AI not generating forms
1. Verify Ollama has the model downloaded
2. Check browser console for errors
3. Speak clearly and use descriptive commands

### Advanced Examples

#### Complex Form
**Command**: "Create an employee form with full name, corporate email, department as select with sales marketing and development options, start date, salary as number, and checkbox to accept terms"

#### Survey Form
**Command**: "Generate a satisfaction survey with 5 radio type questions with options very bad bad regular good excellent"

### Technologies Used

- **Angular 18+**: Main framework
- **TypeScript**: Programming language
- **RxJS**: Reactive programming
- **Web Speech API**: Voice recognition
- **Any LLM**: Ollama (local), OpenAI, Claude, or any compatible AI service
- **Docker**: Ollama containerization
- **SCSS**: Styling

### API Documentation

The application exposes several services:

- **VoiceRecognitionService**: Handles voice input
- **FormGeneratorService**: Generates forms from descriptions
- **OllamaService**: Communicates with any LLM API (adaptable to different AI services)

**Developed with Angular + Ollama + AI**
