import { readSetting, writeSetting } from '../storage/settingsStorage';
import { ColorMode, DEFAULT_TEXT_SIZE, TextSize } from '../enums/viewSettings';
import { SettingKey } from '../enums/storage';

interface SavedViewSettings {
  colorMode: ColorMode;
  textSize: TextSize;
}

export async function loadViewSettings(): Promise<SavedViewSettings> {
  const [savedColorMode, savedTextSize] = await Promise.all([
    readSetting(SettingKey.COLOR_MODE),
    readSetting(SettingKey.TEXT_SIZE),
  ]);
  return { colorMode: toColorMode(savedColorMode), textSize: toTextSize(savedTextSize) };
}

export function saveColorMode(mode: ColorMode): Promise<void> {
  return writeSetting(SettingKey.COLOR_MODE, mode);
}

export function saveTextSize(size: TextSize): Promise<void> {
  return writeSetting(SettingKey.TEXT_SIZE, size);
}

function toColorMode(saved: string): ColorMode {
  for (const mode of Object.values(ColorMode)) {
    if (mode === saved) {
      return mode;
    }
  }
  return ColorMode.SYSTEM;
}

function toTextSize(saved: string): TextSize {
  for (const size of Object.values(TextSize)) {
    if (size === saved) {
      return size;
    }
  }
  return DEFAULT_TEXT_SIZE;
}
