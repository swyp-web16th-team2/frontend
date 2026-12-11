import { create } from 'zustand'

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

            /** 9개 이상 일시 최대 3개 */
            if(obj.votingTotal >= 9 && obj.currentVoting.size === 3) return obj

            /** 5개 이상 8개 이하 일시 최대 2개 */
            if(obj.votingTotal >= 5 && obj.votingTotal <= 8 && obj.currentVoting.size === 2) return obj

            /** 4개 이하 일시 최대 1개 */
            if(obj.votingTotal <= 4 && obj.currentVoting.size === 1) return obj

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