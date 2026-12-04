# Pruebas de Explorar Bagua

## Pruebas en el celular

Las capturas corresponden a las pruebas compartidas el 4 de diciembre de 2026.

### 1. Permiso de ubicación

Al abrir la app apareció el aviso de Android para permitir el acceso a la ubicación.
Este permiso permite mostrar las coordenadas del celular y el marcador azul.

[Captura del permiso](evidencias/telefono/01_permiso_ubicacion.png)

### 2. Mapa y hospedajes

En el mapa aparecen los tres hospedajes con pines naranjas. Al tocar un pin se abre
su ficha con el nombre, la dirección y la descripción. La ficha del hospedaje Sur
se ve completa en una de las miniaturas de la captura de WhatsApp.

[Mapa con los tres pines](evidencias/telefono/05_seguimiento_lectura_2.png)

[Ficha del hospedaje Sur en WhatsApp](evidencias/telefono/06_coordenadas_pegadas.png)

### 3. Seguimiento: antes y después

Comparé las capturas de antes y después. Las coordenadas cambiaron y el marcador
azul se movió a otra posición, mientras que los hospedajes siguieron en el mismo
lugar. En las dos capturas aparece el seguimiento activo en primer plano.

[Antes](evidencias/telefono/04_seguimiento_lectura_1.png)

[Después](evidencias/telefono/05_seguimiento_lectura_2.png)

### 4. Búsqueda con coordenadas inválidas

Al buscar `95, -78`, la app mostró un mensaje indicando que las coordenadas estaban
fuera de rango. La búsqueda se rechazó porque la latitud debe estar entre -90 y 90.

[Captura del mensaje de error](evidencias/telefono/03_busqueda_invalida.png)

### 5. Copia de coordenadas

Copié las coordenadas de la app y las pegué en mi chat de WhatsApp para comprobar
que se podían usar en otra aplicación. La captura muestra el texto en el celular.

[Aviso de copia en la app](evidencias/telefono/02_copiar_coordenadas.png)

[Coordenadas pegadas en WhatsApp](evidencias/telefono/06_coordenadas_pegadas.png)

## Revisión del código

- TypeScript sin errores.
- Seis pruebas automáticas aprobadas: coordenadas válidas, valores fuera de rango,
  valores no finitos, búsqueda vacía, consulta de dirección y datos del JSON.
- Dependencias compatibles con Expo SDK 58.
- Expo Doctor: 20 comprobaciones correctas.
- Exportación Android sin errores.

Las comprobaciones del código se realizaron el 2 de diciembre de 2026.
El proyecto se ejecuta con Expo Go.
