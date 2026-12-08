// Pieza 2: botón de acción
// Props:
//   texto   -> lo que se lee en el botón (por defecto, "Mostrar usuarios")
//   onClick -> función que se ejecuta al pulsarlo (por defecto, no hace nada)
function BotonCargar({ texto = 'Mostrar usuarios', onClick = () => {} }) {
  return (
    <button type="button" className="boton" onClick={onClick}>
      {texto}
    </button>
  );
}

export default BotonCargar;
