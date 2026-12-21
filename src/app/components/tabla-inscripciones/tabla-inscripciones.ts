import { Component, inject } from '@angular/core';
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

  nombreCurso(id: string): string {
    return buscarCurso(id)?.nombre ?? id;
  }
}