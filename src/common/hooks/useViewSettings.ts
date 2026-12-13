import { useCallback, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import type { ColorSchemeName } from 'react-native';
import { loadViewSettings, saveColorMode, saveTextSize } from '../services/viewSettingsService';
import { ColorMode, DEFAULT_TEXT_SIZE, TextSize } from '../enums/viewSettings';
import type { ViewSettings } from '../design/viewSettingsContext';

/** ViewSettingsProvider 가 한 번만 부른다 */
export function useViewSettings(): ViewSettings {
  const systemScheme: ColorSchemeName = useColorScheme();
  const [colorMode, setColorMode] = useState(ColorMode.SYSTEM);
  const [textSize, setTextSize] = useState(DEFAULT_TEXT_SIZE);

  useEffect(() => {
    let isActive: boolean = true;
    void loadViewSettings().then((saved) => {
      if (isActive) {
        setColorMode(saved.colorMode);
        setTextSize(saved.textSize);
      }
    });
    return () => {
      isActive = false;
    };
  }, []);

  const changeColorMode = useCallback((mode: ColorMode): void => {
    setColorMode(mode);
    void saveColorMode(mode);
  }, []);

  const changeTextSize = useCallback((size: TextSize): void => {
    setTextSize(size);
    void saveTextSize(size);
  }, []);

  let isDarkMode: boolean;
  if (colorMode === ColorMode.SYSTEM) {
    isDarkMode = systemScheme === 'dark';
  } else {
    isDarkMode = colorMode === ColorMode.DARK;
  }

  // Context 의 value 다 — 값이 바뀔 때만 새 객체가 되어야 읽는 컴포넌트가 괜히 다시 그려지지 않는다
  return useMemo(
    (): ViewSettings => ({
      isDarkMode, colorMode, textSize, onChangeColorMode: changeColorMode, onChangeTextSize: changeTextSize,
    }),
    [isDarkMode, colorMode, textSize, changeColorMode, changeTextSize],
  );
}
