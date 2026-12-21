// Datos que llegan del formulario
export interface DatosInscripcion {
  nombre: string;
  apellidos: string;
  dni: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
  curso: string;
  modalidad: string;
  condiciones: boolean;
}

// Inscripción guardada: los datos del formulario + un id y la fecha de registro
export interface Inscripcion extends DatosInscripcion {
  id: string;
  fechaRegistro: string;
}