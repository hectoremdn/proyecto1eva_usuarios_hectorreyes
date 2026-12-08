// Pieza 1: lógica de carga (hook personalizado)
import { useState } from 'react';

// Prop url: dirección de la API. Tiene valor por defecto, pero se puede cambiar
function useUsuarios(url = 'http://localhost:3000/api/usuarios') {
  // Estado donde se guarda la lista. Empieza vacía
  const [usuarios, setUsuarios] = useState([]);
  // Estado para el mensaje de error. Vacío = no hay error
  const [error, setError] = useState('');

  // Pide los usuarios a la API y los guarda en el estado
  function cargarUsuarios() {
    setError(''); // Borra el error de un intento anterior

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        return res.json(); // Convierte la respuesta JSON en un array
      })
      .then((datos) => setUsuarios(datos)) // Al cambiar el estado, React vuelve a pintar
      .catch(() => setError('No se han podido cargar los usuarios. Comprueba que la API está encendida.'));
  }

  // Vacía la lista para ocultarla
  function ocultarUsuarios() {
    setUsuarios([]);
  }

  // El hook entrega los datos y las funciones al componente que lo use
  return { usuarios, error, cargarUsuarios, ocultarUsuarios };
}

export default useUsuarios;
