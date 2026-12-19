import { HTTPError } from "ky"
import { create } from "zustand"

export const useSubmitError = create<{ message: string; revision: number }>(() => ({
    message: "",
    revision: 0,
}))

export function showSubmitError(error: unknown) {
    const data = error instanceof HTTPError ? error.data : undefined
    const message = data && typeof data === "object" && "message" in data &&
        typeof data.message === "string" && data.message.trim()
        ? data.message
        : "저장하지 못했어요. 연결을 확인하고 다시 시도해 주세요."
    useSubmitError.setState(state => ({ message, revision: state.revision + 1 }))
}
