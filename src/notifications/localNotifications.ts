import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const CHANNEL_ID = 'laboratorio';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Laboratorio',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'default',
    });
  }
  const permission = await Notifications.getPermissionsAsync();
  if (permission.granted || !permission.canAskAgain) return permission.granted;
  return (await Notifications.requestPermissionsAsync()).granted;
}

async function requirePermission() {
  if (!(await ensureNotificationPermission())) {
    throw new Error('Activa el permiso de notificaciones en los ajustes de la app.');
  }
}

export async function showLocalNotification(): Promise<void> {
  await requirePermission();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Aviso local',
      body: 'Este aviso se generó en tu dispositivo.',
      sound: 'default',
    },
    trigger: Platform.OS === 'android' ? { channelId: CHANNEL_ID } : null,
  });
}

export async function getExpoPushToken(): Promise<string> {
  await requirePermission();
  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) throw new Error('Falta vincular la app a EAS con eas init.');
  const result = await Notifications.getExpoPushTokenAsync({ projectId });
  return result.data;
}
