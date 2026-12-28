import { PresenceDot } from "./PresenceDot"

interface ENTERED_MEMBER {
    isOnline: boolean
    profileImg? : string
    isLeader? : boolean
    isMy? : boolean
    nickname : string
    startingPoint : string
}

export const EnteredMember = ({ isOnline, profileImg, isLeader, isMy, nickname, startingPoint } : ENTERED_MEMBER) => {
    return (
        <li className="flex items-center gap-[12px]">
            <div className="relative shrink-0">
                <div className="flex justify-center items-center size-[56px] text-text-secondary text-title-b bg-gray50 border border-border-default rounded-[8px] overflow-hidden">
                    {
                        profileImg ? <img className="w-full h-full" src={profileImg} alt={`${nickname} 프로필 이미지`}/> : nickname[0]
                    }
                </div>
                <PresenceDot online={isOnline} compact />
            </div>
            <dl>
                <dt className="text-body">
                    {nickname} 
                    { isMy && <span className="ml-[2px] text-text-secondary">(나)</span> }
                    { isLeader && <span className="inline-block w-[37px] h-[27px] leading-[27px] ml-[8px] text-brand600 text-center text-caption bg-bg-selected rounded-[8px]">리더</span> }

                </dt>
                <dd className="text-text-secondary">{startingPoint} 출발</dd>
            </dl>
        </li>
    )
}