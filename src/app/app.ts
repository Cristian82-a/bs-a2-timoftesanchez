import { Component } from '@angular/core';
import { InscripcionForm } from './components/inscripcion-form/inscripcion-form';
import { TablaInscripciones } from './components/tabla-inscripciones/tabla-inscripciones';

@Component({
  selector: 'app-root',
  imports: [InscripcionForm, TablaInscripciones],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}