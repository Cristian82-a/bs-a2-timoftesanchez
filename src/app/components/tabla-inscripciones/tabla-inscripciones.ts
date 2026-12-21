import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { InscripcionesService } from '../../services/inscripciones-service';
import { buscarCurso } from '../../data/cursos';

@Component({
  selector: 'app-tabla-inscripciones',
  imports: [DatePipe],
  templateUrl: './tabla-inscripciones.html',
  styleUrl: './tabla-inscripciones.css'
})
export class TablaInscripciones {
  // La tabla lee las inscripciones del servicio compartido
  private readonly servicio = inject(InscripcionesService);

  readonly inscripciones = this.servicio.inscripciones;
  readonly total = this.servicio.total;

  // id de la inscripción que espera confirmación para borrarse (null = ninguna)
  readonly pendienteEliminar = signal<string | null>(null);

  nombreCurso(id: string): string {
    return buscarCurso(id)?.nombre ?? id;
  }

  pedirConfirmacion(id: string): void {
    this.pendienteEliminar.set(id);
  }

  cancelarEliminar(): void {
    this.pendienteEliminar.set(null);
  }

  confirmarEliminar(id: string): void {
    this.servicio.eliminar(id);
    this.pendienteEliminar.set(null);
  }
}