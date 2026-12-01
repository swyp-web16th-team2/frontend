import { create } from 'zustand'

interface USE_SPACE_FORM_PAGINATION_STORE {
    currentIdx : number;
    SetCurrentIdx : (idx : number) => void;
}

export const useSpaceFormPaginationStore = create<USE_SPACE_FORM_PAGINATION_STORE>((set) => ({
    currentIdx : 0,
    SetCurrentIdx(idx) { set({ currentIdx : idx }) }
}))