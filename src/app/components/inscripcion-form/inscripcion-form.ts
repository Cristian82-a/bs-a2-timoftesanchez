import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CURSOS } from '../../data/cursos';
import { dniValidator, edadMinimaValidator } from '../../validators/validadores';
import { InscripcionesService } from '../../services/inscripciones-service';

const EDAD_MINIMA = 16;

// Patrones de formato
const PATRON_DNI = /^\d{8}[A-Za-z]$/;
const PATRON_TELEFONO = /^\d{9}$/;
const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Mensajes cuando el campo está vacío
const MENSAJES_OBLIGATORIO: Record<string, string> = {
  nombre: 'El nombre es obligatorio.',
  apellidos: 'Los apellidos son obligatorios.',
  dni: 'El DNI es obligatorio.',
  email: 'El correo es obligatorio.',
  telefono: 'El teléfono es obligatorio.',
  fechaNacimiento: 'La fecha de nacimiento es obligatoria.',
  curso: 'Selecciona un curso.',
  modalidad: 'Elige una modalidad.',
  condiciones: 'Debes aceptar las condiciones para inscribirte.'
};

// Mensajes cuando el formato no es correcto
const MENSAJES_FORMATO: Record<string, string> = {
  dni: 'El DNI debe tener 8 números y una letra (por ejemplo, 12345678Z).',
  telefono: 'El teléfono debe tener 9 dígitos.',
  email: 'Introduce un correo válido (por ejemplo, nombre@correo.com).'
};

@Component({
  selector: 'app-inscripcion-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './inscripcion-form.html',
  styleUrl: './inscripcion-form.css'
})
export class InscripcionForm {
  // Servicio compartido donde se guardan las inscripciones
  private readonly servicio = inject(InscripcionesService);

  readonly cursos = CURSOS;

  readonly form = new FormGroup({
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    apellidos: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    dni: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(PATRON_DNI), dniValidator()]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.pattern(PATRON_EMAIL)]
    }),
    telefono: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(PATRON_TELEFONO)]
    }),
    fechaNacimiento: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, edadMinimaValidator(EDAD_MINIMA)]
    }),
    curso: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    modalidad: new FormControl('presencial', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    condiciones: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue]
    })
  });

  // true si el campo es incorrecto y el usuario ya lo ha tocado
  invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && control.touched;
  }

  // true si el campo es correcto y el usuario ya lo ha tocado
  valido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.valid && control.touched;
  }

  // Devuelve el mensaje de error que corresponde al campo
  mensajeError(campo: string): string {
    const errores = this.form.get(campo)?.errors;
    if (!errores) return '';
    if (errores['required']) return MENSAJES_OBLIGATORIO[campo];
    if (errores['minlength']) {
      return `Debe tener al menos ${errores['minlength'].requiredLength} caracteres.`;
    }
    if (errores['email'] || errores['pattern']) return MENSAJES_FORMATO[campo];

    // Errores de los validadores personalizados
    if (errores['dniLetra']) {
      return `La letra del DNI no es correcta. Para ese número debería ser ${errores['dniLetra'].letraCorrecta}.`;
    }
    if (errores['fechaFutura']) return 'La fecha de nacimiento no puede ser posterior a hoy.';
    if (errores['fechaInvalida']) return 'La fecha no es válida.';
    if (errores['edadMinima']) {
      return `Debes tener al menos ${errores['edadMinima'].requerida} años para inscribirte (ahora tienes ${errores['edadMinima'].actual}).`;
    }
    return 'El valor introducido no es válido.';
  }

  enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Guarda la inscripción en el servicio y vacía el formulario
    this.servicio.agregar(this.form.getRawValue());
    this.form.reset();
  }
}