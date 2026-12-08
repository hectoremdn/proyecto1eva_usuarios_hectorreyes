# componentes-usuarios

Paquete reutilizable de React con las tres piezas del listado de usuarios.

| Pieza | Entrada | Valor por defecto | Qué hace |
|---|---|---|---|
| `useUsuarios(url)` | `url` | `http://localhost:3000/api/usuarios` | Devuelve `usuarios`, `error`, `cargarUsuarios` y `ocultarUsuarios` |
| `<BotonCargar />` | `texto`, `onClick` | `"Mostrar usuarios"`, función vacía | Muestra el botón y avisa del clic |
| `<ListaUsuarios />` | `usuarios` | `[]` | Pinta foto, nombre, apellidos y fecha de nacimiento |

## Uso

```jsx
import { useUsuarios, BotonCargar, ListaUsuarios } from 'componentes-usuarios';
import 'componentes-usuarios/estilos.css';
```

## Empaquetar e instalar

```powershell
npm pack                  # dentro de paquete-componentes
cd ..\cliente
npm install ..\paquete-componentes\componentes-usuarios-1.0.0.tgz
```
