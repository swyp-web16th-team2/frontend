import type { ReportErrorSchema } from "@/model/model.report.error";
import type z from "zod";

declare global {
    type REPORT_ERROR_ITEM = z.infer<typeof ReportErrorSchema>

    namespace PARAMS {
        interface API_POST_BUG_REPORT {
            content: string;
            pagePath?: string;
            roomId?: string;
            meetingId?: string;
        }
    }

    namespace API_SUCCESS {
        interface API_POST_BUG_REPORT {
            id: string;
            createdAt: string;
        }
    }
}

export {}
