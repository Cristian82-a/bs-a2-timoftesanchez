import { Injectable, computed, signal } from '@angular/core';
import { DatosInscripcion, Inscripcion } from '../models/inscripcion';

@Injectable({
  providedIn: 'root'
})
export class InscripcionesService {
  // Lista privada: solo el servicio puede modificarla
  private readonly lista = signal<Inscripcion[]>([]);

  // Lista pública de solo lectura para los componentes
  readonly inscripciones = this.lista.asReadonly();

  // Número total de inscripciones (se recalcula solo)
  readonly total = computed(() => this.lista().length);

  // Guarda una nueva inscripción y la devuelve
  agregar(datos: DatosInscripcion): Inscripcion {
    const nueva: Inscripcion = {
      ...datos,
      dni: datos.dni.toUpperCase(),
      id: crypto.randomUUID(),
      fechaRegistro: new Date().toISOString()
    };
    this.lista.update(actual => [...actual, nueva]);
    return nueva;
  }

  // Elimina la inscripción con ese id (ampliación)
  eliminar(id: string): void {
    this.lista.update(actual => actual.filter(inscripcion => inscripcion.id !== id));
  }
}