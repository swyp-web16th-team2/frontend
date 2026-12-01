interface PAGINATION {
    length : number
    idx : number
}

export const Pagination = ({ idx, length } : PAGINATION) => {
    return (
        <ol className="inline-flex gap-[8px]">
            {
                Array.from({length:length}).map((_, i) => {
                    return (
                        <li key={`스페이스-입력폼-현재-챕터-${i}`} className={`${i === idx && "on"} block size-[6px] bg-[#DADEE3] rounded-[100%] duration-200 [&.on]:w-[18px] [&.on]:bg-[#2563EB] [&.on]:rounded-[16px]`} />            
                    )
                })
            }
        </ol>
    )
}