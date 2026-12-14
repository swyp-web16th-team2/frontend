import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { HeaderCreateSpaceForm } from "@/widgets/space-create/Header.CreateSpaceForm"
import { FormCreateSpace } from "@/features/space-form/Form.CreateSpace"

const CreateSpaceFormPageView = () => {
    return (
        <>
            <h1 className="sr-only">스페이스 생성 페이지</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main className="relative">
                        <HeaderCreateSpaceForm/>
                        <FormCreateSpace/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default CreateSpaceFormPageView