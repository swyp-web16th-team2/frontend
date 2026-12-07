import { FormLoopCreateSpace } from "@/widgets/Form/Form.LoopCreateSpace"
import { HeaderLoopCreateSpaceForm } from "@/widgets/Header/Header.LoopCreateSpaceForm"

const LoopCreateSpaceFormPageView = () => {
    
    return (
        <>
            <h1 className="sr-only">스페이스 생성 페이지</h1>
            <HeaderLoopCreateSpaceForm/>
            <main className="relative">
                <FormLoopCreateSpace/>
            </main>
        </>
    )
}

export default LoopCreateSpaceFormPageView