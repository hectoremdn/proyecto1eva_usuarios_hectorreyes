# Pruebas de funcionamiento y accesibilidad

## API (automáticas)

Con la API arrancada, en otra terminal: `cd api` y `npm test`. Comprueba el código 200 y los campos,
la cabecera CORS, la respuesta 204 a `OPTIONS` y el 404.

## Componentes y aplicación (manuales)

| Pieza | Qué hago | Qué debe pasar | Resultado |
|---|---|---|---|
| `BotonCargar` | Abro la página | Se lee "Mostrar usuarios" | |
| `useUsuarios` + `ListaUsuarios` | Pulso el botón | Aparecen todos los alumnos con foto, nombre, apellidos y fecha | |
| `BotonCargar` | Con la lista visible, pulso otra vez | La lista se oculta y vuelve "Mostrar usuarios" | |
| `useUsuarios` | Apago la API y pulso el botón | Aparece un mensaje de error claro | |
| `ListaUsuarios` | Antes de pulsar | No se dibuja nada (usa `[]`) | |
| Teclado | `Tab` y después `Enter` | Se ve el anillo de foco y carga la lista | |
| Consola (F12) | Cargo y oculto la lista | Sin errores ni warnings | |

## Accesibilidad

| Elemento | Colores | Contraste | WCAG AA (mínimo 4,5:1) |
|---|---|---|---|
| Texto del botón | #FFFFFF sobre #1D4ED8 | 6,70:1 | Cumple |
| Texto del botón (hover) | #FFFFFF sobre #1E40AF | 8,72:1 | Cumple |
| Título y lista | #0F172A sobre #FFFFFF | 17,85:1 | Cumple |
| Mensaje de error | #B91C1C sobre #FFFFFF | 6,47:1 | Cumple |

HTML semántico: `lang="es"`, `<main>`, `<h1>`, `<button>`, `<ul>`/`<li>`, `alt` en las fotos y
`role="alert"` en el error.
