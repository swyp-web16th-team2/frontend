import { FormSpaceMyTaste } from "@/widgets/Form/Form.MyTaste"
import { HeaderMyTasteForm } from "@/widgets/Form/Header.MyTasteForm"

const MyTasteSpaceFormPage = () => {

    return (
        <>
            <h1 className="sr-only">내 출발장소 및 취향 입력 페이지</h1>
            <div className="relative overflow-hidden">
                <HeaderMyTasteForm/>
                <main>
                    <FormSpaceMyTaste/>
                </main>
                <div id="recommend-form-portal"></div>
            </div>
        </>
    )
}

export default MyTasteSpaceFormPage