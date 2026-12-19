import { create } from 'zustand'

export function votingLimit(count: number) {
    return count >= 9 ? 3 : count >= 5 ? 2 : 1
}

interface USE_VOTING_PROGRESS_STORE {
    currentVoting : Map<number, string>;
    votingTotal : number
    SelectedVoting : (i : number, id : string) => void;
    UnSelectedVoting : (i : number) => void,
    SetVotingTotal : (total : number) => void,
    UnInit : () => void
}

export const useVotingProgressStore = create<USE_VOTING_PROGRESS_STORE>(( set ) => ({
    currentVoting : new Map(),
    votingTotal : 0,
    SelectedVoting(i, id) {

        set(prev => {
            const obj = {...prev};

            if (obj.currentVoting.size >= votingLimit(obj.votingTotal)) return prev

            obj.currentVoting.set(i, id);

            return obj
        })
    },
    UnSelectedVoting(i) {
        set(prev => {
            const obj = {...prev};

            if(obj.currentVoting.has(i)) obj.currentVoting.delete(i);

            return obj
        })
    },

    SetVotingTotal(total) { set({ votingTotal : total }) },

    UnInit(){ set({ votingTotal : 0, currentVoting : new Map() }) }

}))