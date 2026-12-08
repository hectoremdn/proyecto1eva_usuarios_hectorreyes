// Importamos el módulo nativo 'http' con sintaxis ES Modules (no hay que instalar nada)
import http from 'http';

const PUERTO = 3000;
const ORIGEN_CLIENTE = 'http://localhost:5173'; // Dirección del cliente React (Vite)

// Lista de usuarios que devuelve la API (alumnos de la clase).
// Las fotos son retratos de ejemplo de randomuser.me, no son fotos de los alumnos.
// La fecha va en formato AAAA-MM-DD (día y mes inventados).
const usuarios = [
  {
    id: 1,
    nombre: 'Adrian',
    apellidos: 'Celestrin',
    urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
    fechaNacimiento: '2002-04-12'
  },
  {
    id: 2,
    nombre: 'Manuel',
    apellidos: 'Loren',
    urlImagen: 'https://randomuser.me/api/portraits/men/2.jpg',
    fechaNacimiento: '2007-07-05'
  },
  {
    id: 3,
    nombre: 'Ana',
    apellidos: 'Magallon',
    urlImagen: 'https://randomuser.me/api/portraits/women/1.jpg',
    fechaNacimiento: '2003-04-23'
  },
  {
    id: 4,
    nombre: 'Adrian',
    apellidos: 'Pueyo',
    urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
    fechaNacimiento: '2002-01-03'
  },
  {
    id: 5,
    nombre: 'Héctor',
    apellidos: 'Reyes',
    urlImagen: 'https://randomuser.me/api/portraits/men/4.jpg',
    fechaNacimiento: '2004-08-21'
  },
  {
    id: 6,
    nombre: 'Adrian',
    apellidos: 'Rodriguez',
    urlImagen: 'https://randomuser.me/api/portraits/men/5.jpg',
    fechaNacimiento: '2003-03-08'
  },
  {
    id: 7,
    nombre: 'Laura',
    apellidos: 'Royo',
    urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
    fechaNacimiento: '1998-09-07'
  },
  {
    id: 8,
    nombre: 'Daniel',
    apellidos: 'Sanchez',
    urlImagen: 'https://randomuser.me/api/portraits/men/6.jpg',
    fechaNacimiento: '1993-07-21'
  },
  {
    id: 9,
    nombre: 'Marcos',
    apellidos: 'Villagomez',
    urlImagen: 'https://randomuser.me/api/portraits/men/7.jpg',
    fechaNacimiento: '2004-01-15'
  },
  {
    id: 10,
    nombre: 'Artem',
    apellidos: 'Zimin',
    urlImagen: 'https://randomuser.me/api/portraits/men/8.jpg',
    fechaNacimiento: '2008-08-15'
  }
];


// Creamos el servidor: esta función se ejecuta con cada petición que llega
// req = lo que pide el cliente, res = lo que respondemos
const server = http.createServer((req, res) => {
  // CORS: permitimos que la web del puerto 5173 pueda leer las respuestas
  res.setHeader('Access-Control-Allow-Origin', ORIGEN_CLIENTE);
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Petición previa (preflight) que el navegador envía en algunos casos
  if (req.method === 'OPTIONS') {
    res.writeHead(204); // 204 = correcto, sin contenido
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    // 200 = correcto. charset=utf-8 hace que las tildes se vean bien
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(usuarios)); // Convertimos el array a texto JSON
  } else {
    // Cualquier otra ruta o método
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('No encontrado');
  }
});

// El servidor se queda escuchando en el puerto 3000
server.listen(PUERTO, () => {
  console.log(`Servidor API en http://localhost:${PUERTO}/api/usuarios`);
});
