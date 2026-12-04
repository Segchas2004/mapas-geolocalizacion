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

## Evidencias de teléfono — 4 de diciembre de 2026

| Prueba | Resultado visible | Evidencia |
| --- | --- | --- |
| Solicitud de permiso | Android ofrece ubicación precisa o aproximada y las opciones de autorización. La captura muestra la solicitud, no la decisión final. | [Permiso](evidencias/telefono/01_permiso_ubicacion.png) |
| Copiar coordenadas | Aparece el aviso **Copiado** en la app y el texto de las coordenadas se muestra en el chat personal de WhatsApp. | [Copia](evidencias/telefono/02_copiar_coordenadas.png), [texto en WhatsApp](evidencias/telefono/06_coordenadas_pegadas.png) |
| Coordenadas inválidas | La búsqueda `95, -78` se rechaza y muestra los rangos permitidos. | [Búsqueda inválida](evidencias/telefono/03_busqueda_invalida.png) |
| Mapa y ficha | Se ven los tres pines naranjas, el marcador azul y la ficha Norte abierta. Parte de la ficha queda fuera del borde izquierdo. | [Mapa y ficha](evidencias/telefono/04_seguimiento_lectura_1.png) |
| Seguimiento | Dos capturas muestran **Seguimiento activo en primer plano**, lecturas distintas y un cambio de posición del marcador azul respecto de los hospedajes. | [Lectura 1](evidencias/telefono/04_seguimiento_lectura_1.png), [lectura 2](evidencias/telefono/05_seguimiento_lectura_2.png) |

### Observación del seguimiento

En ambas capturas el seguimiento aparece activo. Las coordenadas cambian y el
marcador azul ocupa una posición diferente respecto de los pines naranjas.
Los hospedajes permanecen en sus ubicaciones del JSON. El valor escrito en el
buscador sigue siendo el mismo, mientras que la lectura del dispositivo cambia.
Esto permite distinguir la consulta del mapa de la ubicación que recibe la app.

Las capturas documentan dos lecturas de ubicación. No registran el tiempo ni la
distancia del recorrido, por lo que no se calcula una distancia caminada.
La versión de estas capturas no se ha asociado a un commit concreto.

### Error controlado

Al introducir `95, -78`, la latitud supera el máximo de 90. La aplicación muestra
el aviso de coordenadas fuera de rango en lugar de mover el mapa a ese valor.

### Copia de coordenadas

Copié las coordenadas de la app y las pegué en mi chat de WhatsApp para comprobar
que se podían usar en otra aplicación. La captura muestra el texto en el celular.

## Evidencias por completar

- Guardar una captura donde se lea completa la ficha del hospedaje.
- Buscar una dirección completa de Bagua y registrar el resultado.
- Comprobar las tres fichas y el retorno con **Seguir mi ubicación**.
- Añadir el cuarto hospedaje al JSON y comprobar su pin.
- Añadir la descripción de la persona que hizo el recorrido y del error más difícil de resolver.
