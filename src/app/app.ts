import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VoiceFormGeneratorComponent } from './features/voice-form-generator/voice-form-generator.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VoiceFormGeneratorComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
