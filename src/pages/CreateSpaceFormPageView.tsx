import { HeaderCreateSpaceForm } from "@/widgets/Header/Header.CreateSpaceForm"
import { FormCreateSpace } from "@/widgets/Form/Form.CreateSpace"

const CreateSpaceFormPageView = () => {
    return (
        <>
            <h1 className="sr-only">스페이스 생성 페이지</h1>
            <HeaderCreateSpaceForm/>
            <main className="relative">
                <FormCreateSpace/>
            </main>
        </>
    )
}

export default CreateSpaceFormPageView