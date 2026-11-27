import { useState } from 'react';
import { Alert, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { getExpoPushToken, showLocalNotification } from './src/notifications/localNotifications';
import { requestPushFromServer } from './src/notifications/pushServer';

export default function App() {
  const [serverStatus, setServerStatus] = useState('Sin solicitud remota');
  const [busy, setBusy] = useState<'local' | 'remote' | null>(null);

  async function handleNotify() {
    setBusy('local');
    try {
      await showLocalNotification();
    } catch (error) {
      Alert.alert('Aviso local', error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(null);
    }
  }

  async function handleServerPush() {
    setBusy('remote');
    setServerStatus('Preparando token…');
    try {
      const token = await getExpoPushToken();
      setServerStatus('Solicitando al servidor…');
      const ticket = await requestPushFromServer(token);
      setServerStatus(`Expo aceptó el envío. Ticket: ${ticket}\nRevisa la bandeja de notificaciones.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setServerStatus(message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.panel}>
        <Text accessibilityRole="header" style={styles.heading}>Notificaciones</Text>
        <Pressable accessibilityRole="button" disabled={busy !== null} onPress={handleNotify}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Mostrar aviso local</Text>
        </Pressable>
        <Pressable accessibilityRole="button" disabled={busy !== null} onPress={handleServerPush}
          style={({ pressed }) => [styles.button, styles.pushButton, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Pedir push al servidor</Text>
        </Pressable>
        <Text accessibilityLiveRegion="polite" style={styles.status}>{serverStatus}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f3f5fb' },
  panel: { width: '100%', maxWidth: 440, padding: 24, borderRadius: 20, backgroundColor: '#ffffff' },
  heading: { color: '#18223a', fontSize: 30, fontWeight: '700', marginBottom: 24 },
  button: { alignItems: 'center', justifyContent: 'center', minHeight: 52, padding: 12, borderRadius: 12, backgroundColor: '#21304c' },
  pushButton: { marginTop: 14, backgroundColor: '#3b5bdb' },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  status: { marginTop: 18, color: '#434e63', lineHeight: 22, textAlign: 'center' },
});
