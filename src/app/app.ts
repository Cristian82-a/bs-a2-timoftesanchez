import { Component } from '@angular/core';
import { InscripcionForm } from './components/inscripcion-form/inscripcion-form';

@Component({
  selector: 'app-root',
  imports: [InscripcionForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}