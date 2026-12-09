import { openDB, type IDBPDatabase } from "idb"
import { useCallback } from "react";

const DB_NAME = String(import.meta.env.VITE_INDEXED_DB_NAME);
const VERSION = Number(import.meta.env.VITE_INDEXED_DB_VERSION);
const STORE_NAME = String(import.meta.env.VITE_INDEXED_DB_STORE_NAME);

type SpaceMeeting = ITEM.SPACE_INFO["meeting"];

type SpaceHistoryRecord = {
    spaceId: ITEM.SPACE_INFO["spaceId"];
    profile: ITEM.SPACE_INFO["profile"];
    metting?: SpaceMeeting | SpaceMeeting[];
    meeting?: SpaceMeeting;
    createdAt: string;
    updatedAt?: number;
};

function GetMeetings(record?: SpaceHistoryRecord): SpaceMeeting[] {
    const meetings = record?.metting ?? record?.meeting;
    return Array.isArray(meetings) ? meetings : meetings ? [meetings] : [];
}

function GetDB() : Promise<IDBPDatabase> {
    return openDB(DB_NAME, VERSION, {
        upgrade(db) {
            if(!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, {keyPath : "spaceId"});
            }
        }
    })
}

export const useIndexedDBHook = () => {

    async function GetSpaceHistory() {
        const db = await GetDB();
        const history: SpaceHistoryRecord[] = await db.getAll(STORE_NAME);
        const latest = history.sort((a, b) => (a.updatedAt ?? 0) - (b.updatedAt ?? 0)).at(-1);

        return latest ? { ...latest, metting: GetMeetings(latest) } : null;
    }

    const AddSpaceHistory = useCallback(async (item : ITEM.SPACE_INFO) => {

        if(!item) return console.log("item undefined",item);

        const db = await GetDB();

        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.store;
        const existing: SpaceHistoryRecord | undefined = await store.get(item.spaceId);
        const meetings = [...GetMeetings(existing)];
        const meetingIndex = meetings.findIndex((meeting) => meeting.id === item.meeting.id);

        if (meetingIndex === -1) {
            meetings.push(item.meeting);
        } else {
            meetings[meetingIndex] = item.meeting;
        }

        const data = {
            spaceId : item.spaceId,
            profile : item.profile,
            metting : meetings,
            ...(store.keyPath === "mbti" ? { mbti: item.spaceId } : {}),
        };
        await Promise.all([
            store.put(data),
            transaction.done,
        ]);

    }, []);

    const DeleteSpaceHistory = useCallback(async (spaceId: string, meetingId: string) => {
        const db = await GetDB();
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.store;
        const existing: SpaceHistoryRecord | undefined = await store.get(spaceId);

        if (existing) {
            const meetings = GetMeetings(existing);
            const remaining = meetings.filter((meeting) => meeting.id !== meetingId);

            if (remaining.length !== meetings.length) {
                const updated = { ...existing, metting: remaining };
                delete updated.meeting;
                await Promise.all([
                    store.put(updated),
                    transaction.done,
                ]);
                return;
            }
        }

        await transaction.done;
    }, []);

    return { GetSpaceHistory, AddSpaceHistory, DeleteSpaceHistory }
}
