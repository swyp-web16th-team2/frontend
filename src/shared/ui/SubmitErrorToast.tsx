import { useEffect } from "react"
import { useSubmitError } from "@/shared/util/submitError"

export function SubmitErrorToast() {
    const { message, revision } = useSubmitError()
    useEffect(() => {
        if (!message) return
        const timer = setTimeout(() => useSubmitError.setState({ message: "" }), 4500)
        return () => clearTimeout(timer)
    }, [message, revision])

    return message ? (
        <div key={revision} role="alert" className="pointer-events-none fixed top-[10%] left-1/2 z-[9999] w-[min(350px,90vw)] -translate-x-1/2 rounded-[12px] bg-gray900 p-[16px] text-body text-white">
            {message}
        </div>
    ) : null
}
