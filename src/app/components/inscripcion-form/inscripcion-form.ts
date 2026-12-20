import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CURSOS } from '../../data/cursos';

@Component({
  selector: 'app-inscripcion-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './inscripcion-form.html',
  styleUrl: './inscripcion-form.css'
})
export class InscripcionForm {
  readonly cursos = CURSOS;

  // Formulario reactivo: un FormControl por cada campo
  readonly form = new FormGroup({
    nombre: new FormControl('', { nonNullable: true }),
    apellidos: new FormControl('', { nonNullable: true }),
    dni: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true }),
    telefono: new FormControl('', { nonNullable: true }),
    fechaNacimiento: new FormControl('', { nonNullable: true }),
    curso: new FormControl('', { nonNullable: true }),
    modalidad: new FormControl('presencial', { nonNullable: true }),
    condiciones: new FormControl(false, { nonNullable: true })
  });

  enviar(): void {
    console.log('Datos del formulario:', this.form.getRawValue());
  }
}