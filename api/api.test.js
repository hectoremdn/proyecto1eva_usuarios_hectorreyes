// Pruebas sencillas de la API, sin librerías (usa el test runner de Node).
// 1) Arranca la API:   node api.js
// 2) En otra terminal: npm test
import { test } from 'node:test';
import assert from 'node:assert';

const URL_API = 'http://localhost:3000/api/usuarios';

test('GET /api/usuarios devuelve una lista con todos los campos', async () => {
  const res = await fetch(URL_API);
  assert.strictEqual(res.status, 200);

  const usuarios = await res.json();
  assert.ok(usuarios.length > 0, 'la lista está vacía');

  for (const u of usuarios) {
    for (const campo of ['id', 'nombre', 'apellidos', 'urlImagen', 'fechaNacimiento']) {
      assert.ok(u[campo], `al usuario ${u.id} le falta ${campo}`);
    }
  }

  // Los id no se pueden repetir: React los usa como key
  const ids = new Set(usuarios.map((u) => u.id));
  assert.strictEqual(ids.size, usuarios.length, 'hay id repetidos');
});

test('permite el origen del cliente (CORS)', async () => {
  const res = await fetch(URL_API);
  assert.strictEqual(res.headers.get('access-control-allow-origin'), 'http://localhost:5173');
});

test('OPTIONS responde 204', async () => {
  const res = await fetch(URL_API, { method: 'OPTIONS' });
  assert.strictEqual(res.status, 204);
});

test('una ruta que no existe responde 404', async () => {
  const res = await fetch('http://localhost:3000/otra');
  assert.strictEqual(res.status, 404);
});
