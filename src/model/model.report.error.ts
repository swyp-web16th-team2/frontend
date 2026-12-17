import z from "zod"

export const ReportErrorSchema = z.object({
    reportError : z.string().trim().min(1, "제보할 오류 내용을 입력해주세요.")
})