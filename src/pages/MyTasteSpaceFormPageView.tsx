import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { FormSpaceMyTaste } from "@/widgets/Form/Form.MyTaste"
import { HeaderMyTasteForm } from "@/widgets/Header/Header.MyTasteForm"

const MyTasteSpaceFormPageView = () => {

    return (
        <>
            <h1 className="sr-only">내 출발장소 및 취향 입력 페이지</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                    <Inner className="bg-[#fff]">
                        <>
                            <HeaderMyTasteForm/>
                            <div className="relative overflow-hidden">
                                <main>
                                    <FormSpaceMyTaste/>
                                    <div id="portal-snackbar"/>
                                </main>
                            </div>
                        </>
                    </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default MyTasteSpaceFormPageView