import { FormSpaceMyTaste } from "@/widgets/Form/Form.MyTaste"
import { HeaderMyTasteForm } from "@/widgets/Header/Header.MyTasteForm"

const MyTasteSpaceFormPageView = () => {

    return (
        <>
            <h1 className="sr-only">내 출발장소 및 취향 입력 페이지</h1>
            <HeaderMyTasteForm/>
            <div className="relative overflow-hidden">
                <main>
                    <FormSpaceMyTaste/>
                </main>
            </div>
        </>
    )
}

export default MyTasteSpaceFormPageView