
import { ImputMemberCount } from "@/features/space-form/Input.memberCount"
import { InputPromiseSchedule } from "@/features/space-form/Input.PromiseSchedule"
import { InputSpaceName } from "@/features/space-form/Input.spaceName"

export const ChapterSpaceInfo = () => {

    return (
        <section className="flex flex-col h-full">
            <h2 className="sr-only">스페이스 정보 입력</h2>
            <p className="text-title-b">
                상상만해도 즐거운 <br/>
                이번 약속을 슬쩍 알려주세요
            </p>
            <ul className="[&>li]:mt-[32px] [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full">
                <li><InputSpaceName/></li>
                <li><InputPromiseSchedule/></li>
                <li><ImputMemberCount/></li>
            </ul>
        </section>
    )
}