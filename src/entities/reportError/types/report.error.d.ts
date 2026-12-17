import type { ReportErrorSchema } from "@/model/model.report.error";
import type z from "zod";

declare global {
    type REPORT_ERROR_ITEM = z.infer<typeof ReportErrorSchema>
}

export {}