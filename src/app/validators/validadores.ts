import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Tabla oficial de letras del DNI: la posición es el resto de dividir el número entre 23
const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

/**
 * Comprueba que la letra del DNI corresponde a su número.
 * Si el formato no es 8 números + 1 letra, no hace nada (eso lo controla Validators.pattern).
 */
export function dniValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = String(control.value ?? '').trim().toUpperCase();
    if (!/^\d{8}[A-Z]$/.test(valor)) return null;

    const numero = Number(valor.slice(0, 8));
    const letraCorrecta = LETRAS_DNI[numero % 23];

    return valor[8] === letraCorrecta ? null : { dniLetra: { letraCorrecta } };
  };
}

/** Calcula la edad en años a partir de una fecha con formato AAAA-MM-DD. */
export function calcularEdad(fecha: string): number {
  const nacimiento = new Date(fecha + 'T00:00:00');
  const hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const diferenciaMeses = hoy.getMonth() - nacimiento.getMonth();
  // Si todavía no ha llegado el cumpleaños de este año, resta uno
  if (diferenciaMeses < 0 || (diferenciaMeses === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  return edad;
}

/** Comprueba que la persona tiene al menos la edad indicada y que la fecha no es futura. */
export function edadMinimaValidator(edadMinima: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (!valor) return null;

    const nacimiento = new Date(valor + 'T00:00:00');
    if (isNaN(nacimiento.getTime())) return { fechaInvalida: true };
    if (nacimiento > new Date()) return { fechaFutura: true };

    const edad = calcularEdad(valor);
    return edad >= edadMinima ? null : { edadMinima: { requerida: edadMinima, actual: edad } };
  };
}