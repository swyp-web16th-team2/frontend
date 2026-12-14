import { openDB, unwrap, type IDBPDatabase } from "idb"

const DB_NAME = String(import.meta.env.VITE_INDEXED_DB_NAME);
const VERSION = Number(import.meta.env.VITE_INDEXED_DB_VERSION) + 2;
const STORE_NAME = String(import.meta.env.VITE_INDEXED_DB_STORE_NAME);

export type SpaceMeeting = Pick<ITEM.HOME, "meetingName" | "scheduledAt" | "memberCount" | "spaceId" | "meetingId"> & {
    placeName: string | undefined;
    isEnded: boolean;
};

type StoredSpaceMeeting = Omit<SpaceMeeting, "isEnded"> & { isEnded?: boolean };
type StoredMeeting = StoredSpaceMeeting | ITEM.SPACE_INFO["meeting"];

type SpaceHistoryRecord = {
    spaceId: ITEM.SPACE_INFO["spaceId"];
    metting?: StoredMeeting | StoredMeeting[];
    meeting?: StoredMeeting;
};

function getMeetings(record: SpaceHistoryRecord): SpaceMeeting[] {
    const meetings = record.metting ?? record.meeting;
    if (!meetings) return [];

    return (Array.isArray(meetings) ? meetings : [meetings]).map((meeting) => {
        if ("meetingId" in meeting) return withEndedFlag(meeting);

        return {
            meetingName: meeting.name,
            scheduledAt: meeting.scheduledAt,
            memberCount: meeting.currentMembers,
            placeName: undefined,
            spaceId: record.spaceId,
            meetingId: meeting.id,
            isEnded: meeting.status === "ENDED",
        };
    });
}

function withEndedFlag(meeting: StoredSpaceMeeting): SpaceMeeting {
    return { ...meeting, isEnded: meeting.isEnded === true };
}

function getDB(): Promise<IDBPDatabase> {
    return openDB(DB_NAME, VERSION, {
        blocking(_currentVersion, _blockedVersion, event) {
            (event.target as IDBDatabase).close();
        },
        upgrade(db, _oldVersion, _newVersion, transaction) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
                return;
            }

            const store = transaction.objectStore(STORE_NAME);
            if (store.keyPath === null) {
                const request = unwrap(store).openCursor();
                request.onsuccess = () => {
                    const cursor = request.result;
                    if (!cursor) return;

                    const meetings: StoredSpaceMeeting[] = cursor.value;
                    cursor.update(meetings.map(withEndedFlag));
                    cursor.continue();
                };
                return;
            }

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

export async function AddSpaceMeetingHistory(item: ITEM.HOME, onlyIfMissing = false) {
    if(!item) return console.log("item undefined",item);

    const db = await getDB();

    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.store;
    const meetings: SpaceMeeting[] = (await store.get(item.spaceId)) ?? [];
    const meetingIndex = meetings.findIndex((meeting) => meeting.meetingId === item.meetingId);
    const isEnded = item.status === "ENDED";
    if (onlyIfMissing && meetingIndex !== -1) {
        const existingMeeting = meetings[meetingIndex];
        if (existingMeeting.isEnded !== isEnded) {
            meetings[meetingIndex] = { ...existingMeeting, isEnded };
            await Promise.all([store.put(meetings, item.spaceId), transaction.done]);
            return;
        }
        await transaction.done;
        return;
    }

    const meeting: SpaceMeeting = {
        meetingName: item.meetingName,
        scheduledAt: item.scheduledAt,
        memberCount: item.memberCount,
        placeName: item.confirmedPlace?.name,
        spaceId: item.spaceId,
        meetingId: item.meetingId,
        isEnded,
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
}

export async function GetSpaceMeetingHistory(spaceId: string): Promise<SpaceMeeting[]> {
    const db = await getDB();
    return (await db.get(STORE_NAME, spaceId)) ?? [];
}

export async function DeleteSpaceMeetingHistory(spaceId: string, meetingId: string) {
    const db = await getDB();
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.store;
    const meetings: SpaceMeeting[] = (await store.get(spaceId)) ?? [];
    const remaining = meetings.filter((meeting) => meeting.meetingId !== meetingId);

    await Promise.all([
        remaining.length !== meetings.length ? store.put(remaining, spaceId) : undefined,
        transaction.done,
    ]);
}
