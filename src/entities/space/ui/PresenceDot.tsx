export function PresenceDot({ online, compact = false }: { online: boolean, compact?: boolean }) {
    const size = compact
        ? "-right-[4px] -bottom-[4px] size-[16px] border-[3px]"
        : "-right-[8px] -bottom-[5px] size-[22px] border-[4px]"

    return <span role="img" aria-label={online ? "접속 중" : "오프라인"}
        className={`absolute rounded-full border-white ${size} ${online ? "bg-[#2ACA47]" : "bg-border-strong"}`} />
}
