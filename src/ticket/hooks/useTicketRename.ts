import { useState } from 'react';
import { renameTicket } from '../services/ticketService';
import { TICKET_NAME_MAX_LENGTH } from '../lib/ticketName';
import type { TicketCardView } from '../lib/ticketCards';

/** 시트가 닫혀 있으면 이름을 바꿀 용지가 없다. hasName — 지울 이름이 있는가 */
export type TicketRenameState = { isOpen: false } | { isOpen: true; ticketId: string; name: string; hasName: boolean };

export interface TicketRenameView {
  state: TicketRenameState;
  maxLength: number;
  onAsk: (card: TicketCardView) => void;
  onChangeName: (name: string) => void;
  onSave: () => void;
  onClear: () => void;
  onCancel: () => void;
}

export function useTicketRename(onRenamed: () => void): TicketRenameView {
  const [state, setState] = useState<TicketRenameState>({ isOpen: false });

  const rename = async (name: string): Promise<void> => {
    if (!state.isOpen) {
      return;
    }
    await renameTicket(state.ticketId, name);
    setState({ isOpen: false });
    onRenamed();
  };

  return {
    state,
    maxLength: TICKET_NAME_MAX_LENGTH,
    onAsk: (card: TicketCardView) => {
      setState({ isOpen: true, ticketId: card.id, name: card.name, hasName: card.name !== '' });
    },
    onChangeName: (name: string) => {
      if (state.isOpen) {
        setState({ ...state, name });
      }
    },
    onSave: () => {
      if (state.isOpen) {
        void rename(state.name);
      }
    },
    onClear: () => void rename(''),
    onCancel: () => setState({ isOpen: false }),
  };
}
