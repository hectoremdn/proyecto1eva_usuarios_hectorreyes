// Pieza 1: lógica de carga (hook personalizado)
import { useState } from 'react';

// url tiene un valor por defecto, pero se puede cambiar para reutilizar el hook
function useUsuarios(url = 'http://localhost:3000/api/usuarios') {
  // Estado donde se guarda la lista. Empieza vacía
  const [usuarios, setUsuarios] = useState([]);

  // Pide los usuarios a la API y los guarda en el estado
  function cargarUsuarios() {
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        return res.json(); // Convierte la respuesta JSON en un array
      })
      .then((datos) => setUsuarios(datos)) // Al cambiar el estado, React vuelve a pintar
      .catch((error) => console.error('No se pudieron cargar los usuarios:', error));
  }

  // Vacía la lista para ocultarla
  function ocultarUsuarios() {
    setUsuarios([]);
  }

  // El hook entrega los datos y las funciones al componente que lo use
  return { usuarios, cargarUsuarios, ocultarUsuarios };
}

export default useUsuarios;
