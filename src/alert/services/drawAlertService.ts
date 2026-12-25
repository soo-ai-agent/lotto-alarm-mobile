import {
  cancelWeeklyAlert,
  hasScheduledAlert,
  readPermission,
  requestExactAlarm,
  requestPermission,
  scheduleWeeklyAlert,
} from '../api/drawAlert';
import { readSetting, writeSetting } from '../../common/storage/settingsStorage';
import { DRAW_ALERT_TIME } from '../../common/lib/round';
import { SettingKey } from '../../common/enums/storage';
import { AlertPermission } from '../enums/alert';
import { DrawAlertMessages } from '../enums/messages';

// 로컬 알림은 예약할 때 문구가 정해져 당첨 여부를 담을 수 없다 — 판정은 앱을 열 때 useDrawCheck 가 한다

interface PermissionResponse {
  granted: boolean;
  canAskAgain: boolean;
}

function toPermission(response: PermissionResponse): AlertPermission {
  if (response.granted) {
    return AlertPermission.GRANTED;
  }
  if (response.canAskAgain) {
    return AlertPermission.UNDETERMINED;
  }
  return AlertPermission.DENIED;
}

export async function loadAlertPermission(): Promise<AlertPermission> {
  return toPermission(await readPermission());
}

export async function enableDrawAlert(): Promise<AlertPermission> {
  const permission: AlertPermission = toPermission(await requestPermission());
  if (permission === AlertPermission.GRANTED) {
    await requestExactAlarmOnce();
    await scheduleWeeklyAlert({
      title: DrawAlertMessages.NOTIFICATION_TITLE,
      body: DrawAlertMessages.NOTIFICATION_BODY,
      weekday: DRAW_ALERT_TIME.weekday,
      hour: DRAW_ALERT_TIME.hour,
      minute: DRAW_ALERT_TIME.minute,
    });
  }
  return permission;
}

// ponytail: 허용 여부를 읽는 API 가 지금 의존성에 없어 한 번만 묻는다. 거절한 사용자는 알림이 최대 1시간 늦는다 —
// 다시 물어야 하면 canScheduleExactAlarms 를 읽는 네이티브 모듈을 붙인다
async function requestExactAlarmOnce(): Promise<void> {
  if ((await readSetting(SettingKey.EXACT_ALARM_ASKED)) !== '') {
    return;
  }
  await writeSetting(SettingKey.EXACT_ALARM_ASKED, 'true');
  await requestExactAlarm();
}

export function isDrawAlertScheduled(): Promise<boolean> {
  return hasScheduledAlert();
}

/** 권한은 앱에서 거둘 수 없다 — 예약만 지운다 */
export function disableDrawAlert(): Promise<void> {
  return cancelWeeklyAlert();
}

/** 알림은 이 기기의 첫 용지를 저장한 직후 한 번만 묻는다 — 이미 물었거나 이미 켜 두었으면 묻지 않는다 */
export async function canAskDrawAlert(isFirstTicket: boolean): Promise<boolean> {
  if (!isFirstTicket) {
    return false;
  }
  const [asked, isScheduled] = await Promise.all([readSetting(SettingKey.DRAW_ALERT_ASKED), hasScheduledAlert()]);
  return asked === '' && !isScheduled;
}

export function markDrawAlertAsked(): Promise<void> {
  return writeSetting(SettingKey.DRAW_ALERT_ASKED, 'true');
}
