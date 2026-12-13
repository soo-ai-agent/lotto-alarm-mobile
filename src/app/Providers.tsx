import { StrictMode } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ViewSettingsProvider } from '../common/components/ViewSettingsProvider';
import { linking } from './providerConfig';

interface Props {
  children: ReactNode;
}

export function Providers({ children }: Props): ReactElement {
  return (
    <StrictMode>
      <SafeAreaProvider>
        <ViewSettingsProvider>
          {/* 딥링크로 열면 첫 화면이 Bootstrap 이 아니다 — 어느 화면으로 시작하든 여기서 네이티브 스플래시를 걷는다 */}
          <NavigationContainer linking={linking} onReady={() => void SplashScreen.hideAsync()}>
            {children}
          </NavigationContainer>
        </ViewSettingsProvider>
      </SafeAreaProvider>
    </StrictMode>
  );
}
