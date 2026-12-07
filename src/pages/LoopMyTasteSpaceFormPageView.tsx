import { HeaderLoopCreateSpaceForm } from "@/widgets/Header/Header.LoopCreateSpaceForm"

import { FormLoopSpaceMyTaste } from "@/widgets/Form/Form.LoopMyTaste"

const LoopMyTasteSpaceFormPageView = () => {

    return (
        <>
            <h1 className="sr-only">내 출발장소 및 취향 입력 페이지</h1>
            <HeaderLoopCreateSpaceForm/>
            <div className="relative overflow-hidden">
                <main>
                    <FormLoopSpaceMyTaste/>
                </main>
            </div>
        </>
    )
}

export default LoopMyTasteSpaceFormPageView