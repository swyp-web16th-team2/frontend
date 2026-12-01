// import { FooterIndexPage } from "../widgets/Index/Footer.IndexPage"
import { FooterIndexPage2 } from "../widgets/Index/Footer.IndexPage2"
import { HeaderIndexPage } from "../widgets/Index/Header.IndexPage"

const IndexPageView = () => {

    return (
        <>
            <h1 className="sr-only">index page view</h1>
            <div className="flex flex-col">
                <HeaderIndexPage/>
                
                <main className="h-[calc(100dvh-116px)]">
                </main>
                {/* <FooterIndexPage/> */}
                <FooterIndexPage2/>
            </div>
        </>
    )
}

export default IndexPageView
