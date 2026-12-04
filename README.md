# Explorar Bagua

Práctica de Mapas y Geolocalización del curso Programación de Aplicaciones Móviles.
Desarrollada con Expo SDK 58, React Native y TypeScript.

## Funciones

- Mapa de Bagua con tres hospedajes de ejemplo cargados desde un JSON.
- Ficha de cada hospedaje con nombre, dirección y descripción.
- Ubicación del teléfono, coordenadas y seguimiento en primer plano.
- Copia de coordenadas al portapapeles.
- Búsqueda por dirección o por latitud y longitud.
- Botón para volver a seguir la ubicación después de una búsqueda.

Los hospedajes son ficticios, como los del documento del curso.

## Ejecutar

Se necesita Node.js 22.13+ o 24.3+ y Expo Go compatible con SDK 58.

```bash
npm ci
npm start
```

Conectar el celular y la computadora a la misma red y escanear el QR de la terminal
con Expo Go. Se necesita internet para cargar el mapa y buscar direcciones.
Para un emulador Android abierto se puede usar `npm run android`.

El proyecto se abre en Expo Go. Una APK independiente requiere configurar
Google Maps para esa compilación.

## Archivos principales

- `App.tsx`: mapa, permisos, seguimiento y controles.
- `data/hospedajes.bagua.json`: hospedajes que se muestran en el mapa.
- `utils/busqueda.ts`: validación de coordenadas y consulta de direcciones.
- `tests/busqueda.test.ts`: pruebas de validación y datos del JSON.
- `PRUEBAS.md`: comprobaciones realizadas y pruebas en teléfono pendientes.
- `evidencias/emulador/`: capturas de las pruebas con ubicación simulada.
- `evidencias/telefono/`: capturas de permiso, copia, búsqueda y seguimiento en teléfono.

## Pruebas de uso

1. Conceder ubicación y esperar las coordenadas.
2. Caminar con la aplicación abierta y observar los cambios.
3. Copiar las coordenadas y pegarlas en una nota.
4. Buscar `-5.639, -78.532` y revisar el resultado.
5. Buscar `95, -78` y comprobar el aviso de error.
6. Buscar una dirección de Bagua y abrir las fichas de los hospedajes.
7. Pulsar **Seguir mi ubicación** después de buscar.
8. Negar el permiso y comprobar que el mapa y los hospedajes siguen visibles.

La búsqueda de direcciones depende del geocodificador del dispositivo.
En Android necesita permiso de ubicación y puede no encontrar algunas direcciones.

## Cuarto hospedaje

Para comprobar que los pines se cargan del JSON, añadir este registro después
del tercero, separado por una coma:

```json
{
  "id": "H04",
  "nombre": "Hospedaje de ejemplo Este",
  "direccion": "Punto didáctico este, Bagua",
  "descripcion": "Cuarto registro para comprobar la carga del JSON.",
  "latitud": -5.638,
  "longitud": -78.528
}
```

Al guardar, debe aparecer un pin adicional sin agregar otro `Marker` en la pantalla.

## Preguntas de cierre

1. **¿Por qué se ve el mapa sin permiso, pero no mi posición?** El mapa carga datos del proveedor. La ubicación del teléfono necesita autorización.
2. **¿Qué diferencia hay entre el pin y el centro del mapa?** El pin señala una coordenada. El centro indica hacia dónde apunta la cámara del mapa.
3. **¿Qué convierte una dirección en coordenadas?** `Location.geocodeAsync()`. Se utiliza el primer resultado.
4. **¿Por qué se cancela la suscripción?** Para dejar de recibir lecturas al salir de la pantalla. El seguimiento también se pausa en segundo plano.
5. **¿Qué funciona sin internet?** Los datos del JSON están incluidos. El GPS puede obtener coordenadas según el dispositivo. Cargar nuevas zonas del mapa y buscar direcciones dependen de servicios externos.

## Configuración de ubicación

Se usa precisión `High`, porque `Balanced`, utilizada en la guía, quedaba esperando
una lectura de red en el emulador. Se conservan los intervalos de cinco metros y
dos segundos y el seguimiento solo en primer plano.

## Comprobaciones del código

```bash
npm run typecheck
npm test
npx expo install --check
npx expo-doctor
```

## Referencias

- Guía de laboratorio Mapas y Geolocalización, Mg. Eder Nicanor Figueroa Piscoya.
- [Mapas](https://docs.expo.dev/versions/v58.0.0/sdk/map-view/)
- [Ubicación](https://docs.expo.dev/versions/v58.0.0/sdk/location/)
- [Portapapeles](https://docs.expo.dev/versions/v58.0.0/sdk/clipboard/)
