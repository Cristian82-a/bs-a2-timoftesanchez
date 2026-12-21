import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CURSOS, buscarCurso } from '../../data/cursos';
import { calcularEdad, dniValidator, edadMinimaValidator } from '../../validators/validadores';
import { InscripcionesService } from '../../services/inscripciones-service';
import { Inscripcion } from '../../models/inscripcion';

// El JavaScript de Bootstrap se carga desde angular.json ("scripts") como variable global
declare const bootstrap: any;

const EDAD_MINIMA = 16;

// Pasos del formulario (ampliación): cada paso agrupa varios campos
interface Paso {
  numero: number;
  titulo: string;
  campos: string[];
}

const PASOS: Paso[] = [
  { numero: 1, titulo: 'Datos personales', campos: ['nombre', 'apellidos', 'dni', 'fechaNacimiento'] },
  { numero: 2, titulo: 'Contacto', campos: ['email', 'telefono'] },
  { numero: 3, titulo: 'Curso y condiciones', campos: ['curso', 'modalidad', 'condiciones'] }
];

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
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './inscripcion-form.html',
  styleUrl: './inscripcion-form.css'
})
export class InscripcionForm {
  // Servicio compartido donde se guardan las inscripciones
  private readonly servicio = inject(InscripcionesService);

  // Referencia al modal del HTML (#modalResumen)
  private readonly modalResumen = viewChild.required<ElementRef<HTMLElement>>('modalResumen');

  readonly cursos = CURSOS;

  // Última inscripción enviada (para el modal y el alert)
  readonly ultimaInscripcion = signal<Inscripcion | null>(null);
  readonly mostrarExito = signal(false);

  // ----- Formulario en varios pasos (ampliación) -----
  readonly pasos = PASOS;
  readonly paso = signal(1);
  readonly pasoActual = computed(() => PASOS[this.paso() - 1]);
  readonly porcentaje = computed(() => Math.round((this.paso() / PASOS.length) * 100));
  readonly esUltimoPaso = computed(() => this.paso() === PASOS.length);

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

  // ----- Navegación entre pasos -----
  // Solo deja avanzar si todos los campos del paso actual son válidos
  siguiente(): void {
    const campos = this.pasoActual().campos;
    campos.forEach(campo => this.form.get(campo)?.markAsTouched());

    const pasoValido = campos.every(campo => this.form.get(campo)?.valid);
    if (!pasoValido) return;

    this.paso.update(p => Math.min(p + 1, PASOS.length));
  }

  anterior(): void {
    this.paso.update(p => Math.max(p - 1, 1));
  }

  // Ayudas para mostrar datos en el modal y en el alert
  nombreCurso(id: string): string {
    return buscarCurso(id)?.nombre ?? id;
  }

  detalleCurso(id: string): string {
    const curso = buscarCurso(id);
    return curso ? `${curso.horas} horas · ${curso.precio} €` : '';
  }

  edad(fecha: string): number {
    return calcularEdad(fecha);
  }

  enviar(): void {
    // Si se pulsa Intro antes del último paso, solo avanza de paso
    if (!this.esUltimoPaso()) {
      this.siguiente();
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // 1. Guarda la inscripción en el servicio
    const nueva = this.servicio.agregar(this.form.getRawValue());

    // 2. Prepara el resumen y el alert de éxito
    this.ultimaInscripcion.set(nueva);
    this.mostrarExito.set(true);

    // 3. Vacía el formulario y vuelve al primer paso
    this.form.reset();
    this.paso.set(1);

    // 4. Abre el modal con el JavaScript de Bootstrap
    bootstrap.Modal.getOrCreateInstance(this.modalResumen().nativeElement).show();
  }

  cerrarAlerta(): void {
    this.mostrarExito.set(false);
  }
}