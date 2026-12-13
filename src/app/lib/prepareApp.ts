import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';

// 앱 시작 1회 준비 — 진입 파일(index.js)의 부수효과 import 로 실행된다.

/**
 * 공식문서: 리소스를 가져오는 동안 스플래시 화면을 표시 상태로 유지하세요
 * https://docs.expo.dev/versions/v57.0.0/sdk/splash-screen/#splashscreenpreventautohideasync
 */
void SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
