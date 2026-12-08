// Pieza 3: lista de usuarios
// Props:
//   usuarios -> array de usuarios que se va a mostrar (por defecto, vacío)

// La API envía AAAA-MM-DD y en el diseño se muestra DD-MM-AAAA
function formatearFecha(fecha = '') {
  return fecha.split('-').reverse().join('-');
}

function ListaUsuarios({ usuarios = [] }) {
  // Si no hay usuarios, no se pinta nada
  if (usuarios.length === 0) return null;

  return (
    <ul className="lista">
      {usuarios.map((u) => (
        // key ayuda a React a identificar cada elemento de la lista
        <li key={u.id} className="usuario">
          {/* alt describe la foto para los lectores de pantalla */}
          <img className="avatar" src={u.urlImagen} alt={`Foto de ${u.nombre} ${u.apellidos}`} />
          <span>
            {u.nombre} {u.apellidos} - {formatearFecha(u.fechaNacimiento)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;
