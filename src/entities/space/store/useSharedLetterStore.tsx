import { create } from 'zustand'

interface USE_SHARED_LETTER_STORE {
    letterPaperRef : HTMLElement | null;
    SetLetterPaperRef : (element : HTMLElement) => void;

}

/** 초대장 공유 관련 store */
export const useSharedLetterStore = create<USE_SHARED_LETTER_STORE>((set) => ({
    letterPaperRef : null,
    SetLetterPaperRef(element) { set({ letterPaperRef : element }) },
}))