import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// M6: Günlük hatırlatma bildirimi.
// Web'de ve Expo Go iOS'ta sınırlı olabilir; her çağrı güvenli şekilde sarılı.
const MESSAGES = [
  'Bugünkü kelimelerini çalışma vakti! 🔥',
  'Serini bozma, birkaç kart çevir 📚',
  'Günlük hedefin seni bekliyor 🎯',
  'Birkaç dakika İngilizce, büyük fark 💪',
];

export async function enableDailyReminder(hour: number, minute: number): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    const perm = await Notifications.getPermissionsAsync();
    let granted = perm.granted;
    if (!granted) granted = (await Notifications.requestPermissionsAsync()).granted;
    if (!granted) return false;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('reminders', {
        name: 'Hatırlatmalar',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'LumoraEng',
        body: MESSAGES[Math.floor(Math.random() * MESSAGES.length)],
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId: 'reminders',
      },
    });
    return true;
  } catch {
    return false;
  }
}

export async function disableDailyReminder() {
  if (Platform.OS === 'web') return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {
    // yoksay
  }
}
