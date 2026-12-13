import { create } from 'zustand'

interface USE_CONFIRM_VOTING_STORE {
    targetIdx : number;
    SetTargetIdx : (idx : number) => void;
}

export const useConfirmVotingStore = create<USE_CONFIRM_VOTING_STORE>((set) => ({
    targetIdx : 0,
    SetTargetIdx(idx) {
        set({ targetIdx : idx })
    }

}))