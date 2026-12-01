
import { BtnSubmitSpaceInfo } from "@/features/Button/Button.SubmitSpaceInfo"
import { ImputMemberCount } from "@/features/Input/Input.memberCount"
import { InputPromiseSchedule } from "@/features/Input/Input.PromiseSchedule"
import { InputSpaceName } from "@/features/Input/Input.spaceName"

export const ChapterSpaceInfo = ({ isEdit = true } : FORM_CHAPTER_IS_EDIT) => {

    return (
        <section>
            <h2 className="sr-only">스페이스 정보 입력</h2>
            <p className="text-title-b">
                상상만해도 즐거운 <br/>
                이번 약속을 슬쩍 알려주세요
            </p>
            <ul className="mb-[184px] [&>li]:mt-[32px] [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full">
                <li><InputSpaceName/></li>
                <li><InputPromiseSchedule/></li>
                <li><ImputMemberCount/></li>
            </ul>
            <BtnSubmitSpaceInfo isEdit={isEdit}/>
        </section>
    )
}