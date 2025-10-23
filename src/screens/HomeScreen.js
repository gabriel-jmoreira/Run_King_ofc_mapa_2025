import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function HomeScreen() {
  const mapRef = useRef(null);
  const [region, setRegion] = useState({
    latitude: -22.9068, // Rio de Janeiro default
    longitude: -43.1729,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  });
  const [hasLocation, setHasLocation] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        setRegion(r => ({
          ...r,
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        }));
        setHasLocation(true);
        // center camera on user smoothly
        mapRef.current?.animateToRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }, 600);
      } catch (e) {
        // keep default RJ region
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={region}
          showsUserLocation
          followsUserLocation
        >
          {!hasLocation && (
            <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />
          )}
        </MapView>

        {/* Top overlay: Desafios, Crews, Eventos */}
        <View style={styles.topOverlay}>
          <View style={styles.topPill}>
            <TouchableOpacity style={[styles.pillBtn, styles.pillBtnLime]}>
              <Text style={styles.pillText}>Desafios</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.pillBtn, styles.pillBtnLime]}>
              <Text style={styles.pillText}>Crews</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.pillBtn, styles.pillBtnLime]}>
              <Text style={styles.pillText}>Eventos</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom overlay: Play, Pause, Stop */}
        <View style={styles.bottomOverlay}>
          <View style={styles.bottomPill}>
            <TouchableOpacity style={[styles.actionBtn, styles.playBtn]}>
              <Text style={styles.actionText}>Play</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.pauseBtn]}>
              <Text style={styles.actionText}>Pause</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.stopBtn]}>
              <Text style={styles.actionText}>Stop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  mapContainer: { flex: 1, position: 'relative' },
  topOverlay: { position: 'absolute', top: 40, left: 0, right: 0, alignItems: 'center', zIndex: 10 },
  topPill: { flexDirection: 'row', gap: 8, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 6 },
  pillBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  pillBtnLime: { backgroundColor: '#BEF264' },
  pillText: { fontWeight: '600' },
  bottomOverlay: { position: 'absolute', bottom: 24, left: 0, right: 0, alignItems: 'center', zIndex: 10 },
  bottomPill: { flexDirection: 'row', gap: 12, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  actionBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  playBtn: { backgroundColor: '#65A30D' },
  pauseBtn: { backgroundColor: '#374151' },
  stopBtn: { backgroundColor: '#EF4444' },
  actionText: { color: '#fff', fontWeight: '600' },
});
