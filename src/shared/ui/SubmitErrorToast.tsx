import { SvgInfoEmpty } from "@/shared/icon/svg.info"
import { SnackBar } from "./SnackBar"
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
        <div key={revision} role="alert" className="pointer-events-none fixed top-[10%] left-1/2 z-[9999] w-[min(350px,90vw)] -translate-x-1/2">
            <SnackBar icon={<SvgInfoEmpty/>} contents={message} className="w-full h-auto min-h-[56px] py-[12px] wrap-anywhere [&>div]:shrink-0"/>
        </div>
    ) : null
}
