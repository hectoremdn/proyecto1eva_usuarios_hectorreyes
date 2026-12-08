// Pieza 2: botón de acción
// Props:
//   texto   -> lo que se lee en el botón
//   onClick -> función que se ejecuta al pulsarlo
function BotonCargar({ texto = 'Mostrar usuarios', onClick = () => {} }) {
  return (
    <button type="button" className="boton" onClick={onClick}>
      {texto}
    </button>
  );
}

export default BotonCargar;
