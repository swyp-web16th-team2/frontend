import { create } from 'zustand'

interface USE_NICKNAME_LAYER_STORE {
    isLayer : boolean;
    ToggleSetNicknameLayer : () => void;
}

export const useNicknameLayerStore = create<USE_NICKNAME_LAYER_STORE>((set) => ({
    isLayer : false,
    ToggleSetNicknameLayer() {
        set(prev => {
            const obj = {...prev};

            obj["isLayer"] = !obj["isLayer"];

            return obj
        })
    }
}))