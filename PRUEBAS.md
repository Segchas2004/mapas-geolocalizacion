# Pruebas

Comprobaciones realizadas el 2 de diciembre de 2026.

## Código

- TypeScript: sin errores.
- Pruebas automáticas: seis aprobadas.
- Dependencias compatibles con Expo SDK 58.
- Expo Doctor: 20 comprobaciones correctas.
- Exportación Android sin errores. No se generó una APK independiente.

## Emulador

- Mapa de Bagua con tres pines naranjas.
- Permiso denegado: aviso visible y botones de ubicación desactivados.
- Ficha del hospedaje Norte con los datos del JSON.
- Posición simulada `-5.637500, -78.533000`, marcador azul y seguimiento activo.
- Búsqueda `95, -78`: aviso de coordenadas fuera de rango.

Capturas: [ficha del hospedaje](evidencias/emulador/02_ficha_hospedaje.png)
y [coordenadas inválidas](evidencias/emulador/03_coordenadas_invalidas.png).
La posición del emulador es simulada.

## Pendientes en el teléfono

- Caminar y observar cómo cambian las coordenadas y el marcador.
- Copiar las coordenadas y pegarlas en una nota.
- Buscar una dirección completa de Bagua.
- Revisar las tres fichas y volver con **Seguir mi ubicación**.
- Añadir el cuarto hospedaje al JSON y comprobar su pin.
- Registrar la observación del desplazamiento y un error encontrado con su solución.

Estas pruebas en teléfono todavía no tienen evidencias registradas.
