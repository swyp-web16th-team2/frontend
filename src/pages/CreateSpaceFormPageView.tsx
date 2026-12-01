import { HeaderCreateSpaceForm } from "@/widgets/Form/Header.CreateSpaceForm"
import { FormCreateSpace } from "@/widgets/Form/Form.CreateSpace"

const CreateSpaceFormPageView = () => {
    return (
        <>
            <h1 className="sr-only">스페이스 생성 페이지</h1>
            
            <main className="relative">
                <HeaderCreateSpaceForm/>
                <FormCreateSpace/>
            </main>
        </>
    )
}

export default CreateSpaceFormPageView