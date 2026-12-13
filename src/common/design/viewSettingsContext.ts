import { createContext } from 'react';
import { ColorMode, DEFAULT_TEXT_SIZE, TextSize } from '../enums/viewSettings';

/** 글자 크기와 번호 공 크기에만 곱한다 — 간격과 누르는 영역은 그대로 둔다 */
export const textScale: Record<TextSize, number> = {
  [TextSize.SMALL]: 0.9,
  [TextSize.NORMAL]: 1,
  [TextSize.LARGE]: 1.2,
};

export interface ViewSettings {
  /** 화면 모드가 '휴대폰 설정' 이면 휴대폰의 모드를 따른 결과 */
  isDarkMode: boolean;
  colorMode: ColorMode;
  textSize: TextSize;
  onChangeColorMode: (mode: ColorMode) => void;
  onChangeTextSize: (size: TextSize) => void;
}

function failOutsideProvider(): never {
  throw new Error('ViewSettingsProvider 안에서만 쓴다');
}

export const ViewSettingsContext = createContext<ViewSettings>({
  isDarkMode: false,
  colorMode: ColorMode.SYSTEM,
  textSize: DEFAULT_TEXT_SIZE,
  onChangeColorMode: failOutsideProvider,
  onChangeTextSize: failOutsideProvider,
});
