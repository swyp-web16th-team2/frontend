import { openDB, unwrap, type IDBPDatabase } from "idb"
import { useCallback } from "react";

const DB_NAME = String(import.meta.env.VITE_INDEXED_DB_NAME);
const VERSION = Number(import.meta.env.VITE_INDEXED_DB_VERSION) + 1;
const STORE_NAME = String(import.meta.env.VITE_INDEXED_DB_STORE_NAME);

type SpaceMeeting = Pick<ITEM.HOME, "meetingName" | "scheduledAt" | "memberCount" | "spaceId" | "meetingId"> & {
    placeName: string | undefined;
};

type StoredMeeting = SpaceMeeting | ITEM.SPACE_INFO["meeting"];

type SpaceHistoryRecord = {
    spaceId: ITEM.SPACE_INFO["spaceId"];
    metting?: StoredMeeting | StoredMeeting[];
    meeting?: StoredMeeting;
};

function getMeetings(record: SpaceHistoryRecord): SpaceMeeting[] {
    const meetings = record.metting ?? record.meeting;
    if (!meetings) return [];

    return (Array.isArray(meetings) ? meetings : [meetings]).map((meeting) => {
        if ("meetingId" in meeting) return meeting;

        return {
            meetingName: meeting.name,
            scheduledAt: meeting.scheduledAt,
            memberCount: meeting.currentMembers,
            placeName: undefined,
            spaceId: record.spaceId,
            meetingId: meeting.id,
        };
    });
}

function getDB(): Promise<IDBPDatabase> {
    return openDB(DB_NAME, VERSION, {
        upgrade(db, _oldVersion, _newVersion, transaction) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
                return;
            }

            const store = transaction.objectStore(STORE_NAME);
            if (store.keyPath === null) return;

            const request = unwrap(store).getAll();
            request.onsuccess = () => {
                const records: SpaceHistoryRecord[] = request.result;
                const database = unwrap(db);
                database.deleteObjectStore(STORE_NAME);
                const history = database.createObjectStore(STORE_NAME);

                for (const record of records) {
                    history.put(getMeetings(record), record.spaceId);
                }
            };
        },
    });
}

export const useIndexedDBHook = () => {
    async function GetSpaceMeetingHistory(spaceId: string): Promise<SpaceMeeting[]> {
        const db = await getDB();
        return (await db.get(STORE_NAME, spaceId)) ?? [];
    }

    const AddSpaceMeetingHistory = useCallback(async (item : ITEM.HOME) => {

        if(!item) return console.log("item undefined",item);

        const db = await getDB();

        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.store;
        const meetings: SpaceMeeting[] = (await store.get(item.spaceId)) ?? [];
        const meetingIndex = meetings.findIndex((meeting) => meeting.meetingId === item.meetingId);
        const meeting: SpaceMeeting = {
            meetingName: item.meetingName,
            scheduledAt: item.scheduledAt,
            memberCount: item.memberCount,
            placeName: item.confirmedPlace?.name,
            spaceId: item.spaceId,
            meetingId: item.meetingId,
        };

        if (meetingIndex === -1) {
            meetings.push(meeting);
        } else {
            meetings[meetingIndex] = meeting;
        }

        await Promise.all([
            store.put(meetings, item.spaceId),
            transaction.done,
        ]);

    }, []);

    const DeleteSpaceMeetingHistory = useCallback(async (spaceId: string, meetingId: string) => {
        const db = await getDB();
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.store;
        const meetings: SpaceMeeting[] = (await store.get(spaceId)) ?? [];
        const remaining = meetings.filter((meeting) => meeting.meetingId !== meetingId);

        await Promise.all([
            remaining.length !== meetings.length ? store.put(remaining, spaceId) : undefined,
            transaction.done,
        ]);
    }, []);

    return { GetSpaceMeetingHistory, AddSpaceMeetingHistory, DeleteSpaceMeetingHistory }
}
