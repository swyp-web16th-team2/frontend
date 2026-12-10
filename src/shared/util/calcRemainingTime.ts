import { CombindZeroStr } from "./combindZeroStr";

export function CalcRemainingTime(date : string) : {
    hours : string,
    minutes : string,
    seconds : string
} {
    const totalSeconds = Math.ceil(Math.max(0, Date.parse(date) - Date.now()) / 1000);

    return {
        hours: CombindZeroStr(Math.floor(totalSeconds / 3600)),
        minutes: CombindZeroStr(Math.floor(totalSeconds / 60) % 60),
        seconds: CombindZeroStr(totalSeconds % 60)
    };
}
