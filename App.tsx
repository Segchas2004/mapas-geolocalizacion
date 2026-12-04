import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator, Alert, AppState, Keyboard, KeyboardAvoidingView,
  Linking, Platform, Pressable, StatusBar, StyleSheet, Text, TextInput, View,
} from 'react-native';
import MapView, { Callout, Marker, type Region } from 'react-native-maps';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import hospedajes from './data/hospedajes.bagua.json';
import { analizarConsulta, validarPunto, type Punto } from './utils/busqueda';

const BAGUA: Region = {
  latitude: -5.639, longitude: -78.532,
  latitudeDelta: 0.025, longitudeDelta: 0.025,
};

function Boton({ texto, onPress, disabled = false }: {
  texto: string; onPress: () => void; disabled?: boolean;
}) {
  return <Pressable accessibilityRole="button" disabled={disabled}
    accessibilityState={{ disabled }} onPress={onPress}
    style={({ pressed }) => [styles.button, disabled && styles.disabled, pressed && styles.pressed]}>
    <Text style={styles.buttonText}>{texto}</Text>
  </Pressable>;
}

function MapaBagua() {
  const mapaRef = useRef<MapView>(null);
  const seguirRef = useRef(true);
  const mapaListoRef = useRef(false);
  const centroPendienteRef = useRef<Punto | null>(null);
  const buscandoRef = useRef(false);
  const pidiendoPermisoRef = useRef(false);
  const montadoRef = useRef(true);
  const [posicion, setPosicion] = useState<Punto | null>(null);
  const [estado, setEstado] = useState('Esperando permiso de ubicación');
  const [permiso, setPermiso] = useState<Location.LocationPermissionResponse | null>(null);
  const [consulta, setConsulta] = useState('');
  const [buscando, setBuscando] = useState(false);
  const [appActiva, setAppActiva] = useState(AppState.currentState === 'active');

  function centrarEn(punto: Punto) {
    if (!mapaListoRef.current) { centroPendienteRef.current = punto; return; }
    mapaRef.current?.animateToRegion({ ...punto, latitudeDelta: 0.01, longitudeDelta: 0.01 }, 450);
  }

  async function solicitarPermiso() {
    if (pidiendoPermisoRef.current) return null;
    pidiendoPermisoRef.current = true;
    try {
      const respuesta = await Location.requestForegroundPermissionsAsync();
      if (montadoRef.current) {
        setPermiso(respuesta);
        if (!respuesta.granted) {
          setPosicion(null);
          setEstado('Permiso denegado: el mapa y los hospedajes siguen disponibles');
        }
      }
      return respuesta;
    } catch {
      if (montadoRef.current) setEstado('No se pudo solicitar el permiso de ubicación');
      return null;
    } finally { pidiendoPermisoRef.current = false; }
  }

  useEffect(() => {
    montadoRef.current = true;
    void solicitarPermiso();
    const cambio = AppState.addEventListener('change', nuevo => {
      setAppActiva(nuevo === 'active');
      if (nuevo === 'active') {
        void Location.getForegroundPermissionsAsync().then(respuesta => {
          if (montadoRef.current) {
            setPermiso(respuesta);
            if (!respuesta.granted) {
              setPosicion(null);
              setEstado('Permiso denegado: el mapa y los hospedajes siguen disponibles');
            }
          }
        }).catch(() => {});
      }
    });
    return () => { montadoRef.current = false; cambio.remove(); };
  }, []);

  useEffect(() => {
    if (!permiso?.granted || !appActiva) return;
    let activo = true;
    let suscripcion: Location.LocationSubscription | undefined;

    function actualizar(lectura: Location.LocationObject) {
      if (!activo) return;
      const punto = { latitude: lectura.coords.latitude, longitude: lectura.coords.longitude };
      setPosicion(punto);
      if (seguirRef.current) centrarEn(punto);
      setEstado(seguirRef.current ? 'Seguimiento activo en primer plano' : 'Viendo resultado; el GPS sigue activo');
    }

    async function iniciarSeguimiento() {
      setEstado('Obteniendo ubicación…');
      try {
        const servicios = await Location.hasServicesEnabledAsync();
        if (!activo) return;
        if (!servicios) { setEstado('Activa la ubicación del teléfono para usar el seguimiento'); return; }
        const primera = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High, mayShowUserSettingsDialog: false,
        });
        if (!activo) return;
        actualizar(primera);
        suscripcion = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 5, timeInterval: 2000, mayShowUserSettingsDialog: false },
          actualizar,
          razon => { if (activo) setEstado('Error de ubicación: ' + razon); },
        );
        if (!activo) suscripcion.remove();
      } catch {
        if (activo) setEstado('No se pudo leer la ubicación. Revisa el GPS y los permisos.');
      }
    }

    void iniciarSeguimiento();
    // Dejar de escuchar cuando se cierra la pantalla o la app pasa a segundo plano.
    return () => { activo = false; suscripcion?.remove(); };
  }, [permiso?.granted, appActiva]);

  async function copiarCoordenadas() {
    if (!posicion) { Alert.alert('Sin ubicación', 'Espera la primera lectura del teléfono.'); return; }
    const texto = posicion.latitude.toFixed(6) + ', ' + posicion.longitude.toFixed(6);
    try {
      await Clipboard.setStringAsync(texto);
      Alert.alert('Copiado', texto);
    } catch { Alert.alert('Portapapeles', 'No se pudieron copiar las coordenadas.'); }
  }

  async function buscarLugar() {
    if (buscandoRef.current) return;
    Keyboard.dismiss();
    buscandoRef.current = true; setBuscando(true);
    try {
      const entrada = analizarConsulta(consulta);
      let destino: Punto;
      if (entrada.tipo === 'coordenadas') {
        destino = entrada.punto;
      } else {
        // En Android, la búsqueda de direcciones también necesita permiso de ubicación.
        const autorizacion = permiso?.granted ? permiso : await solicitarPermiso();
        if (!autorizacion?.granted) throw new Error('Permite la ubicación para buscar direcciones. Puedes buscar por coordenadas sin ese permiso.');
        const resultados = await Location.geocodeAsync(entrada.direccion);
        if (!resultados.length) throw new Error('No se encontró esa dirección. Prueba una dirección más completa de Bagua.');
        destino = validarPunto({ latitude: resultados[0].latitude, longitude: resultados[0].longitude });
      }
      if (!montadoRef.current || AppState.currentState !== 'active') return;
      seguirRef.current = false;
      centrarEn(destino);
      setEstado(permiso?.granted ? 'Viendo resultado; el GPS sigue activo' : 'Viendo resultado en el mapa');
    } catch (error) {
      if (montadoRef.current) Alert.alert('Búsqueda fallida', error instanceof Error ? error.message : 'Revisa el texto y la conexión.');
    } finally {
      buscandoRef.current = false;
      if (montadoRef.current) setBuscando(false);
    }
  }

  function seguirUbicacion() {
    if (!posicion) return;
    seguirRef.current = true;
    centrarEn(posicion);
    setEstado('Seguimiento activo en primer plano');
  }

  return <SafeAreaView style={styles.container}>
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.controls}>
        <Text style={styles.title}>Explorar Bagua</Text>
        <Text style={styles.status} accessibilityLiveRegion="polite">{estado}</Text>
        {permiso && !permiso.granted && <Boton
          texto={permiso.canAskAgain ? 'Permitir ubicación' : 'Revisar permisos en Ajustes'}
          onPress={() => { if (permiso.canAskAgain) void solicitarPermiso(); else void Linking.openSettings(); }}
        />}
        <View style={styles.searchRow}>
          <TextInput style={styles.input} value={consulta} onChangeText={setConsulta}
            accessibilityLabel="Dirección o coordenadas"
            placeholder="Dirección o -5.639, -78.532" placeholderTextColor="#64748b"
            autoCapitalize="none" autoCorrect={false} returnKeyType="search"
            editable={!buscando} onSubmitEditing={() => void buscarLugar()} />
          <Boton texto={buscando ? 'Buscando…' : 'Buscar'} onPress={() => void buscarLugar()} disabled={buscando} />
        </View>
        {buscando && <ActivityIndicator color="#1d4ed8" accessibilityLabel="Buscando lugar" />}
        <Text style={styles.coordinates} selectable>{posicion
          ? 'Lat: ' + posicion.latitude.toFixed(6) + ' · Lon: ' + posicion.longitude.toFixed(6)
          : 'Coordenadas pendientes'}</Text>
        <View style={styles.actionRow}>
          <View style={styles.action}><Boton texto="Copiar coordenadas" onPress={() => void copiarCoordenadas()} disabled={!posicion} /></View>
          <View style={styles.action}><Boton texto="Seguir mi ubicación" onPress={seguirUbicacion} disabled={!posicion} /></View>
        </View>
      </View>
      <View style={styles.mapArea}>
        <MapView ref={mapaRef} style={styles.map} initialRegion={BAGUA}
          onMapReady={() => {
            mapaListoRef.current = true;
            if (centroPendienteRef.current) {
              const punto = centroPendienteRef.current; centroPendienteRef.current = null; centrarEn(punto);
            }
          }}>
          {posicion && <Marker coordinate={posicion} title="Mi ubicación" pinColor="#2563eb" />}
          {hospedajes.map(hospedaje => <Marker key={hospedaje.id}
            coordinate={{ latitude: hospedaje.latitud, longitude: hospedaje.longitud }}
            pinColor="#f97316" accessibilityLabel={hospedaje.nombre}>
            <Callout><View style={styles.callout}>
              <Text style={styles.calloutTitle}>{hospedaje.nombre}</Text>
              <Text style={styles.calloutText}>{hospedaje.direccion}</Text>
              <Text style={styles.calloutText}>{hospedaje.descripcion}</Text>
            </View></Callout>
          </Marker>)}
        </MapView>
      </View>
      <Text style={styles.caption}>Pines naranjas: hospedajes ficticios de la práctica</Text>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><StatusBar barStyle="dark-content" /><MapaBagua /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  controls: { padding: 12, gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  status: { fontSize: 13, lineHeight: 18, color: '#334155' },
  searchRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: { flex: 1, minHeight: 46, paddingHorizontal: 10, paddingVertical: 10, borderWidth: 1, borderColor: '#94a3b8', borderRadius: 8, backgroundColor: '#fff', color: '#0f172a', fontSize: 14 },
  coordinates: { color: '#0f172a', fontSize: 14, lineHeight: 20 },
  actionRow: { flexDirection: 'row', gap: 8 }, action: { flex: 1 },
  button: { minHeight: 44, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#1d4ed8', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 13, textAlign: 'center' },
  disabled: { opacity: 0.45 }, pressed: { opacity: 0.75 },
  mapArea: { flex: 1, minHeight: 100 }, map: { flex: 1 },
  callout: { width: 220, padding: 10 },
  calloutTitle: { color: '#0f172a', fontWeight: '700', fontSize: 15, marginBottom: 5 },
  calloutText: { color: '#334155', fontSize: 13, marginBottom: 3 },
  caption: { color: '#475569', textAlign: 'center', fontSize: 11, padding: 7 },
});
