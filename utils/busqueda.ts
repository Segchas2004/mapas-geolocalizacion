export type Punto = { latitude: number; longitude: number };
export type Consulta =
  | { tipo: 'coordenadas'; punto: Punto }
  | { tipo: 'direccion'; direccion: string };

export function validarPunto(punto: Punto): Punto {
  if (!Number.isFinite(punto.latitude) || !Number.isFinite(punto.longitude) ||
      Math.abs(punto.latitude) > 90 || Math.abs(punto.longitude) > 180) {
    throw new Error('Coordenadas fuera de rango. Latitud: -90 a 90; longitud: -180 a 180.');
  }
  return punto;
}

export function analizarConsulta(texto: string): Consulta {
  const entrada = texto.trim();
  if (!entrada) throw new Error('Escribe una dirección o latitud, longitud.');
  const par = entrada.match(/^([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)$/);
  if (par) {
    return {
      tipo: 'coordenadas',
      punto: validarPunto({ latitude: Number(par[1]), longitude: Number(par[2]) }),
    };
  }
  return { tipo: 'direccion', direccion: entrada + ', Bagua, Amazonas, Perú' };
}
