import * as Notifications from 'expo-notifications';
import * as IntentLauncher from 'expo-intent-launcher';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

/** 예약을 덮어쓸 수 있게 고정 id 를 쓴다 — 회차가 바뀌어도 알림은 하나뿐이다 */
const DRAW_ALERT_ID: string = 'draw-result';

/** Android 14(API 34)부터 정확한 시각 알람 권한이 새로 설치한 앱에 기본으로 꺼져 있다 */
const EXACT_ALARM_DEFAULT_OFF_API: number = 34;

/**
 * '알람 및 리마인더' 설정 화면을 열고 사용자가 돌아올 때까지 기다린다.
 * 이 권한이 없으면 OS 가 예약을 최대 1시간 미룬다 — 돌아온 뒤에 예약해야 정각 알람으로 걸린다.
 */
export async function requestExactAlarm(): Promise<void> {
  if (Platform.OS !== 'android' || Number(Platform.Version) < EXACT_ALARM_DEFAULT_OFF_API) {
    return;
  }
  await IntentLauncher.startActivityAsync(IntentLauncher.ActivityAction.REQUEST_SCHEDULE_EXACT_ALARM, {
    // 네이티브 빌드에는 app 설정이 늘 실려 있다 — expoConfig 가 비는 것은 Expo Go 류 실행뿐
    data: `package:${Constants.expoConfig?.android?.package}`,
  });
}

export function readPermission(): Promise<Notifications.NotificationPermissionsStatus> {
  return Notifications.getPermissionsAsync();
}

export function requestPermission(): Promise<Notifications.NotificationPermissionsStatus> {
  return Notifications.requestPermissionsAsync();
}

export interface WeeklyAlert {
  title: string;
  body: string;
  /** 1 = 일요일 (expo-notifications 규약) */
  weekday: number;
  hour: number;
  minute: number;
}

export async function scheduleWeeklyAlert(alert: WeeklyAlert): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(DRAW_ALERT_ID).catch(() => undefined);
  await Notifications.scheduleNotificationAsync({
    identifier: DRAW_ALERT_ID,
    content: { title: alert.title, body: alert.body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: alert.weekday,
      hour: alert.hour,
      minute: alert.minute,
    },
  });
}

export async function hasScheduledAlert(): Promise<boolean> {
  const scheduled: Notifications.NotificationRequest[] = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.some((notification) => notification.identifier === DRAW_ALERT_ID);
}

export function cancelWeeklyAlert(): Promise<void> {
  return Notifications.cancelScheduledNotificationAsync(DRAW_ALERT_ID);
}
