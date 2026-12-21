export interface Curso {
  id: string;
  nombre: string;
  horas: number;
  precio: number;
}

export const CURSOS: Curso[] = [
  { id: 'html-css', nombre: 'Maquetación web con HTML y CSS', horas: 40, precio: 120 },
  { id: 'javascript', nombre: 'JavaScript desde cero', horas: 60, precio: 180 },
  { id: 'angular', nombre: 'Aplicaciones web con Angular', horas: 80, precio: 250 },
  { id: 'bootstrap', nombre: 'Diseño responsive con Bootstrap', horas: 30, precio: 90 },
  { id: 'figma', nombre: 'Diseño de interfaces con Figma', horas: 25, precio: 75 },
  { id: 'git', nombre: 'Control de versiones con Git y GitHub', horas: 20, precio: 60 }
];

// Devuelve el curso que tiene ese id (o undefined si no existe)
export function buscarCurso(id: string): Curso | undefined {
  return CURSOS.find(curso => curso.id === id);
}