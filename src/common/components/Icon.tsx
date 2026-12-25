import React from 'react';
import { Image } from 'expo-image';
import { IconName } from '../enums/icon';
import { iconStyles } from './Icon.styles';

const ICON_SOURCES: Record<IconName, number> = {
  [IconName.CHEVRON_LEFT]: require('../../../assets/icons/chevron-left.png'),
  [IconName.CHEVRON_RIGHT]: require('../../../assets/icons/chevron-right.png'),
  [IconName.CHEVRON_DOWN]: require('../../../assets/icons/chevron-down.png'),
  [IconName.CLOSE]: require('../../../assets/icons/close.png'),
  [IconName.CHECK]: require('../../../assets/icons/check.png'),
  [IconName.SETTINGS]: require('../../../assets/icons/settings.png'),
  [IconName.EDIT]: require('../../../assets/icons/edit.png'),
  [IconName.CAMERA]: require('../../../assets/icons/camera.png'),
  [IconName.CAMERA_OFF]: require('../../../assets/icons/camera-off.png'),
};

interface IconProps {
  name: IconName;
  size: number;
  color: string;
}

/** 검은 선 그림에 테마 색을 입힌다 — 뜻은 감싸는 버튼의 accessibilityLabel 이 말한다 */
export function Icon({ name, size, color }: IconProps): React.ReactElement {
  return <Image source={ICON_SOURCES[name]} style={iconStyles.icon(size)} tintColor={color} accessible={false} />;
}
