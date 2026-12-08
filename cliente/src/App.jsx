// Las tres piezas se importan del paquete instalado (.tgz), no de rutas locales
import { useUsuarios, BotonCargar, ListaUsuarios } from 'componentes-usuarios'
import 'componentes-usuarios/estilos.css'
import './App.css'

function App() {
  // Pieza 1: el hook guarda los usuarios y sabe cargarlos y ocultarlos
  const { usuarios, error, cargarUsuarios, ocultarUsuarios } = useUsuarios()
  const hayUsuarios = usuarios.length > 0

  return (
    <div className="pagina">
      <main className="contenedor">
        <h1 className="titulo">Listado de usuarios</h1>

        {/* Pieza 2: el mismo botón muestra u oculta según el estado */}
        <BotonCargar
          texto={hayUsuarios ? 'Ocultar usuarios' : 'Mostrar usuarios'}
          onClick={hayUsuarios ? ocultarUsuarios : cargarUsuarios}
        />

        {/* role="alert" hace que el lector de pantalla lea el error */}
        {error && <p className="error" role="alert">{error}</p>}

        {/* Pieza 3: recibe el array por props y lo pinta */}
        <ListaUsuarios usuarios={usuarios} />
      </main>
    </div>
  )
}

export default App
