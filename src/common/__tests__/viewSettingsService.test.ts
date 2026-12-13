import { loadViewSettings, saveColorMode, saveTextSize } from '../services/viewSettingsService';
import { writeSetting } from '../storage/settingsStorage';
import { getDatabase } from '../storage/database';
import { ColorMode, TextSize } from '../enums/viewSettings';
import { SettingKey } from '../enums/storage';
import type { SQLiteDatabase } from 'expo-sqlite';

// jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 써서 파일 안의 테스트가 DB 를 함께 쓴다
beforeEach(async () => {
  const database: SQLiteDatabase = await getDatabase();
  await database.runAsync('DELETE FROM settings');
});

describe('loadViewSettings', () => {
  it('저장한 적 없으면 기기 설정을 따르고 글자는 보통', async () => {
    expect(await loadViewSettings()).toEqual({ colorMode: ColorMode.SYSTEM, textSize: TextSize.NORMAL });
  });

  it('저장한 값을 되읽는다', async () => {
    await saveColorMode(ColorMode.DARK);
    await saveTextSize(TextSize.SMALL);
    expect(await loadViewSettings()).toEqual({ colorMode: ColorMode.DARK, textSize: TextSize.SMALL });
  });

  it('모르는 값이 저장돼 있으면 기본값으로 읽는다', async () => {
    await writeSetting(SettingKey.COLOR_MODE, 'SEPIA');
    await writeSetting(SettingKey.TEXT_SIZE, 'HUGE');
    expect(await loadViewSettings()).toEqual({ colorMode: ColorMode.SYSTEM, textSize: TextSize.NORMAL });
  });
});
