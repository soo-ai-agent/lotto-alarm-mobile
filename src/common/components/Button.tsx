import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { useStyles } from '../design/useStyles';
import { ButtonKind } from '../enums/button';
import type { IconName } from '../enums/icon';
import { buttonStyles } from './Button.styles';

interface ButtonProps {
  label: string;
  kind: ButtonKind;
  onPress: () => void;
  /** 조건을 채워야 켜지는 버튼(직접 입력의 저장)만 넘긴다 — 나머지는 늘 켜져 있다 */
  disabled?: boolean;
  /** 글자 앞 아이콘 — 무엇으로 하는 일인지 그림이 말해 줄 때만 넘긴다(홈의 QR 찍기) */
  icon?: IconName;
}

/** 폭을 가득 채우는 버튼 — 화면·시트의 주요 행동과 그 아래 두 번째 선택지 */
export function Button({ label, kind, onPress, disabled = false, icon }: ButtonProps): React.ReactElement {
  const styles = useStyles(buttonStyles);
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" style={styles.button(kind, disabled)}>
      {icon !== undefined && <Icon name={icon} size={styles.iconSize} color={styles.label(kind, disabled).color} />}
      <AppText style={styles.label(kind, disabled)}>{label}</AppText>
    </Pressable>
  );
}
