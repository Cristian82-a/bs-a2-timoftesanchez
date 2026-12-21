# 🎓 FormaPlus — Formulario de inscripción a cursos (BS-A2)

Aplicación web desarrollada con **Angular** y **Bootstrap 5** para inscribirse en cursos de formación. Tiene un formulario reactivo con validaciones completas (incluidos dos validadores personalizados), un modal con el resumen de los datos, un alert de éxito y una tabla con las inscripciones realizadas, guardadas en un servicio.

**Autor:** Cristian Timofte Sánchez — DAW, IES L'Estació
**Módulo:** Diseño de Interfaces Web (DIW) — Tarea 2, nivel medio

---

## ✨ Funcionalidades

### Obligatorias
- **Campos:** nombre, apellidos, DNI, correo, teléfono, fecha de nacimiento, curso (`select`), modalidad (`radio`: presencial / online) y aceptación de condiciones (`checkbox`).
- **Validaciones:**
  - Campos obligatorios (`Validators.required` y `Validators.requiredTrue` para las condiciones).
  - Nombre y apellidos con un mínimo de 2 caracteres (`Validators.minLength`).
  - Formato de correo (`Validators.email` + `Validators.pattern`).
  - Teléfono de 9 dígitos y DNI con 8 números y una letra (`Validators.pattern`).
  - **DNI con letra correcta** (validador personalizado).
  - **Mayor de 16 años** y fecha no futura (validador personalizado).
- **Mensajes de error bajo cada campo** que solo aparecen cuando el campo ha sido **tocado**.
- Clases **`is-valid` / `is-invalid`** de Bootstrap aplicadas dinámicamente.
- **Botón de envío deshabilitado** mientras el formulario no es válido.
- Al enviar se muestra un **modal de Bootstrap con el resumen** (incluida la edad calculada y las horas y el precio del curso) y un **alert de éxito** que se puede cerrar.
- **Tabla de inscripciones realizadas** bajo el formulario, con el total.

### Ampliaciones
- **Formulario en tres pasos con barra de progreso** (`progress` de Bootstrap): datos personales, contacto y curso. El botón «Siguiente» solo avanza si los campos del paso actual son válidos y «Anterior» vuelve sin perder los datos.
- **Eliminar inscripciones** de la tabla, con confirmación «¿Eliminar? Sí / No» en la propia fila.

---

## 🛠️ Tecnologías
- [Angular](https://angular.dev/) (componentes standalone, formularios reactivos, signals y la sintaxis de control `@if` / `@for`)
- [Bootstrap 5.3](https://getbootstrap.com/) — CSS y JavaScript (necesario para el modal y el menú desplegable)
- TypeScript

---

## 🚀 Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/Cristian82-a/bs-a2-timoftesanchez.git

# 2. Entrar en la carpeta
cd bs-a2-timoftesanchez

# 3. Instalar las dependencias
npm install

# 4. Arrancar el servidor de desarrollo (equivale a ng serve)
npm start
```

Después se abre en el navegador `http://localhost:4200`.

> La carpeta `node_modules` no se incluye en el repositorio (está en `.gitignore`). Se genera con `npm install`.

### Integración de Bootstrap
Tal como indica el enunciado, Bootstrap se carga desde `angular.json`:
- `bootstrap.min.css` en el array **`styles`**.
- `bootstrap.bundle.min.js` en el array **`scripts`**.

---

## 🧩 Estructura del proyecto

```
src/app/
├── components/
│   ├── inscripcion-form/       → Formulario reactivo en 3 pasos, alert de éxito y modal de resumen
│   └── tabla-inscripciones/    → Tabla de inscripciones con opción de eliminar
├── services/
│   └── inscripciones-service.ts → Servicio que almacena las inscripciones (signals)
├── validators/
│   └── validadores.ts          → Validadores personalizados: dniValidator y edadMinimaValidator
├── models/
│   └── inscripcion.ts          → Interfaces DatosInscripcion e Inscripcion
├── data/
│   └── cursos.ts               → Lista de cursos y función buscarCurso()
├── app.ts / app.html           → Componente principal: navbar y las dos tarjetas
└── app.config.ts
```

```
App
├── InscripcionForm      → al enviar llama a InscripcionesService.agregar()
└── TablaInscripciones   → lee InscripcionesService.inscripciones() y llama a eliminar()
          ▲
          └── InscripcionesService (providedIn: 'root') — fuente de datos compartida
```

### Comunicación entre componentes
Los dos componentes no se comunican directamente: comparten el **servicio `InscripcionesService`**, que se inyecta con `inject()`. Como está declarado con `providedIn: 'root'`, existe una única instancia para toda la aplicación. La lista de inscripciones es un **signal**, así que cuando el formulario añade una inscripción la tabla se actualiza automáticamente.

### Formulario reactivo
- Se crea con `FormGroup` y un `FormControl` por campo (`nonNullable: true` para que `reset()` vuelva a los valores iniciales).
- Los métodos `invalido()` y `valido()` comprueban `invalid` / `valid` junto con `touched` para mostrar los errores solo en campos tocados.
- `mensajeError()` devuelve el texto adecuado según el tipo de error (`required`, `minlength`, `email`, `pattern`, `dniLetra`, `edadMinima`, `fechaFutura`).

### Validadores personalizados (`validators/validadores.ts`)
- **`dniValidator()`**: calcula el resto de dividir el número del DNI entre 23 y comprueba la letra con la tabla oficial `TRWAGMYFPDXBNJZSQVHLCKE`. Si no coincide, devuelve el error `dniLetra` con la letra correcta.
- **`edadMinimaValidator(16)`**: calcula la edad con `calcularEdad()` (teniendo en cuenta si ya ha pasado el cumpleaños este año) y devuelve `edadMinima` o `fechaFutura` según el caso.

---

## 🎨 Componentes de Bootstrap utilizados
`navbar` (con `collapse`) · `card` · `form-control` · `form-select` · `form-check` (radio y checkbox) · `is-valid` / `is-invalid` / `invalid-feedback` · `btn` / `btn-group` · `alert` · `modal` · `table` (`table-striped`, `table-hover`, `table-responsive`) · `badge` · `progress` · rejilla `row` / `col-*` · utilidades de espaciado, color y flex.

## 📱 Diseño responsive
| Dispositivo | Formulario | Tabla |
|---|---|---|
| Móvil (< 768 px) | Una columna, botones a todo el ancho, solo números en los pasos | Se ocultan Contacto y Fecha; desplazamiento lateral con `table-responsive` |
| Tablet (≥ 768 px) | Dos columnas | Se muestra la Fecha |
| Escritorio (≥ 992 px) | Dos columnas | Todas las columnas |

## ♿ Accesibilidad
- Cada campo tiene su `label` asociado y los radios están agrupados en un `fieldset` con `legend`.
- La barra de progreso usa `role="progressbar"` y `aria-valuenow`.
- Los botones que solo tienen icono (🗑️) tienen `aria-label`.

---

## 🤖 Uso de IA y origen del código
Este proyecto se ha desarrollado con la ayuda de **Claude (Anthropic)** como asistente:
- La IA propuso la estructura de componentes y el código de cada fase, que he revisado, probado en el navegador (escritorio, tablet y móvil) y subido paso a paso con un commit por funcionalidad.
- El algoritmo de la letra del DNI (resto de dividir entre 23 y tabla `TRWAGMYFPDXBNJZSQVHLCKE`) es el método oficial publicado por el Ministerio del Interior.
- La apertura del modal con `bootstrap.Modal.getOrCreateInstance()` sigue la documentación oficial de Bootstrap.
- Los cursos, horas y precios son inventados para el ejercicio.
- No se ha copiado código de otros repositorios. El resto sigue la documentación oficial de Angular y Bootstrap.