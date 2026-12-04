import test from 'node:test';
import assert from 'node:assert/strict';
import { analizarConsulta, validarPunto } from '../utils/busqueda.ts';
import { readFileSync } from 'node:fs';

test('reconoce las coordenadas de Bagua con espacios y signo', () => {
  assert.deepEqual(analizarConsulta('  -5.639 , -78.532  '), {
    tipo: 'coordenadas', punto: { latitude: -5.639, longitude: -78.532 },
  });
  assert.deepEqual(analizarConsulta('+0, +180'), {
    tipo: 'coordenadas', punto: { latitude: 0, longitude: 180 },
  });
});

test('rechaza coordenadas fuera de rango, como el ejemplo del PDF', () => {
  for (const entrada of ['95, -78', '-91, 0', '0, 181']) {
    assert.throws(() => analizarConsulta(entrada), /fuera de rango/);
  }
});

test('no deja pasar valores numéricos no finitos al mapa', () => {
  assert.throws(() => validarPunto({ latitude: NaN, longitude: 0 }));
  assert.throws(() => validarPunto({ latitude: 0, longitude: Infinity }));
});

test('rechaza una búsqueda vacía', () => {
  assert.throws(() => analizarConsulta('  '), /Escribe una dirección/);
});

test('prepara las direcciones para buscar dentro de Bagua', () => {
  assert.deepEqual(analizarConsulta('Av. Héroes del Cenepa'), {
    tipo: 'direccion', direccion: 'Av. Héroes del Cenepa, Bagua, Amazonas, Perú',
  });
});

test('los tres hospedajes tienen identificadores únicos y coordenadas válidas', () => {
  const datos = JSON.parse(readFileSync(new URL('../data/hospedajes.bagua.json', import.meta.url), 'utf8'));
  assert.equal(datos.length, 3);
  assert.equal(new Set(datos.map((h: { id: string }) => h.id)).size, 3);
  for (const h of datos) {
    assert.ok(h.nombre && h.direccion && h.descripcion);
    validarPunto({ latitude: h.latitud, longitude: h.longitud });
  }
});
