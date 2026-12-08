# Del diseño de Figma al código

**Nota:** el CSS de abajo está escrito a mano a partir de las propiedades del diseño.
No es la salida literal de Figma. Para el vídeo: en Figma, clic derecho sobre el botón,
**Copy/Paste as → Copy as CSS**, pega el resultado y compáralo con esta versión.

## CSS adaptado

Está repartido en dos archivos: la página y el contenedor en `cliente/src/App.css`, y el botón
y la lista en `paquete-componentes/estilos.css`.

```css
.pagina {            /* Frame: fondo de pantalla */
  min-height: 100vh;
  padding: 183px 16px 40px; /* misma altura de la tarjeta en las dos pantallas */
  box-sizing: border-box;
  background: #F8FAFC;
  font-family: Inter, system-ui, sans-serif;
}

.contenedor {        /* Frame "Contenedor": Auto Layout vertical, gap 16, padding 40 */
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* alineados a la izquierda, como en el frame */
  box-sizing: border-box;  /* los 640px incluyen padding y borde */
  gap: 16px;
  max-width: 640px;
  margin: 0 auto;
  padding: 40px;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
}

.titulo  { margin: 0; font-size: 28px; line-height: 36px; font-weight: 700; color: #0F172A; }

.boton {             /* Componente, variante Estado=Normal */
  min-width: 180px;  /* mismo ancho con "Mostrar" y con "Ocultar" */
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background: #1D4ED8;
  color: #FFFFFF;
  font: 600 16px/24px Inter, system-ui, sans-serif;
  cursor: pointer;
}
.boton:hover         { background: #1E40AF; }                           /* Estado=Hover */
.boton:focus-visible { outline: 3px solid #0F172A; outline-offset: 2px; } /* Estado=Focus */

.lista {             /* Frame "Lista de usuarios": vertical, gap 12 */
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.usuario {           /* Componente "Fila de usuario": horizontal, gap 12 */
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: #0F172A;
}

.avatar  { flex-shrink: 0; width: 50px; height: 50px; border-radius: 50%; object-fit: cover; border: 1px solid #CBD5E1; box-sizing: border-box; }
```

## Qué se adapta y por qué (para explicarlo en el vídeo)

| En Figma | En el código | Motivo |
|---|---|---|
| Ancho fijo de 640 px | `max-width: 640px` | Se adapta a pantallas pequeñas |
| Variantes Normal, Hover y Focus | `:hover` y `:focus-visible` | El navegador gestiona los estados |
| Anillo de foco oscuro con separación | `outline` + `outline-offset` | Es la forma sencilla y visible en CSS |
| Frames con Auto Layout | `flexbox` con `gap` | Es su equivalente en CSS |
| Frame "Lista de usuarios" y componente "Fila de usuario" | `<ul>` y `<li>` | Es la lista que pide el enunciado, y los lectores de pantalla la reconocen como lista |
| Propiedad `Texto` del botón | prop `texto` en React | El mismo componente sirve para mostrar y ocultar |
| Fecha escrita como DD-MM-AAAA | `formatearFecha()` | La API envía AAAA-MM-DD |
