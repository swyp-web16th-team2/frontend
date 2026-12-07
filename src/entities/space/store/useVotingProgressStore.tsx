import { create } from 'zustand'

interface USE_VOTING_PROGRESS_STORE {
    currentVoting : Map<number, true>;
    SelectedVoting : (i : number) => void;
    UnSelectedVoting : (i : number) => void,
}

export const useVotingProgressStore = create<USE_VOTING_PROGRESS_STORE>(( set ) => ({
    currentVoting : new Map(),
    SelectedVoting(i) {
        set(prev => {
            const obj = {...prev};

            obj.currentVoting.set(i, true);

            return obj
        })
    },
    UnSelectedVoting(i) {
        set(prev => {
            const obj = {...prev};

            if(obj.currentVoting.has(i)) obj.currentVoting.delete(i);

            return obj
        })
    }

}))