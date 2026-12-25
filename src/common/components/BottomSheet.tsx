import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyles } from '../design/useStyles';
import { bottomSheetStyles } from './BottomSheet.styles';

const KEYBOARD_BEHAVIOR = Platform.select({ ios: 'padding' as const, default: 'height' as const });

interface BottomSheetProps {
  isVisible: boolean;
  /** 목록이 긴 회차 선택 시트만 화면의 80% 높이로 올라온다 */
  isTall: boolean;
  /** 바깥을 누르거나 Android 뒤로 가기를 눌렀을 때 */
  onClose: () => void;
  children: React.ReactNode;
}

/** 아래에서 올라오는 시트의 틀 — 막, 손잡이, 위쪽 둥근 모서리. 제목과 버튼은 각 시트가 넣는다 */
export function BottomSheet({ isVisible, isTall, onClose, children }: BottomSheetProps): React.ReactElement {
  const styles = useStyles(bottomSheetStyles);
  const bottomInset: number = useSafeAreaInsets().bottom;

  return (
    <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
      {/* 입력 칸이 있는 시트(용지 이름)는 키보드가 올라오면 그만큼 위로 민다 */}
      <KeyboardAvoidingView behavior={KEYBOARD_BEHAVIOR} style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} accessible={false} />
        <View style={styles.sheet(isTall, bottomInset)}>
          <View style={styles.grabber} />
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
