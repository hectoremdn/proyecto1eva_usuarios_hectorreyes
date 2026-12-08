# Listado de usuarios

Proyecto final de Desarrollo de Interfaces (2º DAM).

| Carpeta | Contenido |
|---|---|
| `api/` | API en Node.js puro: `GET http://localhost:3000/api/usuarios` |
| `paquete-componentes/` | `useUsuarios`, `BotonCargar` y `ListaUsuarios`, empaquetados con `npm pack` |
| `cliente/` | React + Vite en `http://localhost:5173`, usa el paquete `.tgz` |
| `docs/` | Del diseño al código y pruebas |

## Arrancar

Terminal 1:

```powershell
cd api
node api.js
```

Terminal 2:

```powershell
cd cliente
npm install
npm run dev
```
