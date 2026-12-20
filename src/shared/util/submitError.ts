import { HTTPError } from "ky"
import { create } from "zustand"

export const useSubmitError = create<{ message: string; revision: number }>(() => ({
    message: "",
    revision: 0,
}))

export class MeetingCloseError extends Error {}

export function showSubmitError(error: unknown) {
    const data = error instanceof HTTPError ? error.data : undefined
    const message = error instanceof MeetingCloseError ? error.message
        : data && typeof data === "object" && "message" in data &&
        typeof data.message === "string" && data.message.trim()
        ? data.message
        : "잠시 후 다시 시도해 주세요."
    useSubmitError.setState(state => ({ message, revision: state.revision + 1 }))
}
