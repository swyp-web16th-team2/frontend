import {
    AddSpaceMeetingHistory,
    DeleteSpaceMeetingHistory,
    GetSpaceMeetingHistory,
} from "../lib/spaceMeetingHistory";

export const useIndexedDBHook = () => {
    return { GetSpaceMeetingHistory, AddSpaceMeetingHistory, DeleteSpaceMeetingHistory };
};
