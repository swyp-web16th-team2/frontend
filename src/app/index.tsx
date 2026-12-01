import { RouterProvider, createBrowserRouter } from 'react-router-dom'

import "./css/globals.css"

import { LayoutWrapper } from './ui/LayoutWrapper'

// import { SpaceSetupGuard } from './components/SpaceSetupGuard'

import IndexPageView from '../pages/IndexPageView'
import CreateSpaceFormPageView from '../pages/CreateSpaceFormPageView'
import SpacePageRoomView from '@/pages/SpacePageRoomView'
import CreateSpaceCompletePageView from '@/pages/CreateSpaceCompletePageView'
import MyTasteSpaceFormPage from '@/pages/MyTasteSpaceFormPage'

const App = () => {
    return (
        <RouterProvider router={createBrowserRouter([
            {
                path : "/",
                element : <LayoutWrapper/>,
                children : [
                    {
                        index : true,
                        element : <IndexPageView/>
                    },
                    {
                        path : "space",
                        children : [
                            {
                                /** 모임 생성 */
                                path : "create",
                                children : [
                                    {
                                        index : true,
                                        element : <CreateSpaceFormPageView/>, 
                                    },
                                    /** 모임 생성 완료 */
                                    {
                                        path : "complete/:roomId/:userId",
                                        element : <CreateSpaceCompletePageView/>
                                    }
                                ]
                            },
                            {
                                // /:roomId/:userId
                                path : "room",
                                children : [
                                    {
                                        /** 모임 방 */
                                        path : ":roomId",
                                        children : [
                                            /** 모임 방에 들어간 유저 */
                                            {
                                                path : ":userId",
                                                children : [
                                                    {
                                                        index : true,
                                                        element : <SpacePageRoomView/>,
                                                    },
                                                    /** 모임 방에 들어가서 출발위치 및 취향 입력 */
                                                    {
                                                        path : "mytaste",
                                                        element : <MyTasteSpaceFormPage/>
                                                    },
                                                ]
                                            }
                                        ]
                                    }
                                ]
                            },
                        ]
                    },
                ]
            }
        ], { basename: import.meta.env.BASE_URL })} />
    )
}

export default App
