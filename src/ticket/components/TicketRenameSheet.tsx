import React from 'react';
import { TextInput, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BottomSheet } from '../../common/components/BottomSheet';
import { Button } from '../../common/components/Button';
import { useStyles } from '../../common/design/useStyles';
import { useTextScale } from '../../common/design/useTextScale';
import { fillMessage } from '../../common/lib/fillMessage';
import { ButtonKind } from '../../common/enums/button';
import { TicketRenameMessages } from '../enums/messages';
import { ticketRenameSheetStyles } from './TicketRenameSheet.styles';
import type { TicketRenameView } from '../hooks/useTicketRename';

/** 용지에 이름을 붙이거나 고친다 — 이름이 있으면 지워서 순번으로 되돌릴 수 있다 */
export function TicketRenameSheet({
  state, maxLength, onChangeName, onSave, onClear, onCancel,
}: TicketRenameView): React.ReactElement {
  const styles = useStyles(ticketRenameSheetStyles);
  const scale: number = useTextScale();

  return (
    <BottomSheet isVisible={state.isOpen} isTall={false} onClose={onCancel}>
      {state.isOpen && (
        <View style={styles.texts}>
          <AppText style={styles.title}>{TicketRenameMessages.TITLE}</AppText>
          <TextInput
            value={state.name}
            onChangeText={onChangeName}
            onSubmitEditing={onSave}
            maxLength={maxLength}
            autoFocus
            returnKeyType="done"
            placeholder={TicketRenameMessages.PLACEHOLDER}
            placeholderTextColor={styles.placeholderColor}
            accessibilityLabel={TicketRenameMessages.TITLE}
            style={styles.input(scale)}
          />
          <AppText style={styles.hint}>{fillMessage(TicketRenameMessages.HINT, { maxLength })}</AppText>
        </View>
      )}
      <View style={styles.actions}>
        <Button label={TicketRenameMessages.SAVE} kind={ButtonKind.PRIMARY} onPress={onSave} />
        {state.isOpen && state.hasName && (
          <Button label={TicketRenameMessages.CLEAR} kind={ButtonKind.PLAIN} onPress={onClear} />
        )}
      </View>
    </BottomSheet>
  );
}
