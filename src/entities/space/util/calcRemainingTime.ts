import { CombindZeroStr } from "@/shared/util/combindZeroStr";

export function CalcRemainingTime(date : string) : {
    hours : string,
    minutes : string
} {
    const diff = Math.max(0, new Date(date).getTime() - Date.now());

    return {
        hours: CombindZeroStr(Math.floor(diff / (1000 * 60 * 60))),
        minutes: CombindZeroStr(Math.floor((diff / (1000 * 60)) % 60))
    };
}