import { RouterProvider, createBrowserRouter } from 'react-router-dom'

import "./css/globals.css"

import { LayoutWrapper } from './ui/LayoutWrapper'

import IndexPageView from '../pages/IndexPageView'
import CreateSpaceFormPageView from '../pages/CreateSpaceFormPageView'
import SpacePageRoomView from '@/pages/SpacePageRoomView'
import CreateSpaceCompletePageView from '@/pages/CreateSpaceCompletePageView'
import MyTasteSpaceFormPageView from '@/pages/MyTasteSpaceFormPageView'
import SpaceInvitationPageView from '@/pages/SpaceInvitationPageView'
import SpaceInvitationFormPageView from '@/pages/SpaceInvitationFormPageView'

import { LoaderSpaceInfo } from './loader/loader.space.info'
import { LoaderMyProfile } from './loader/loader.my.profile'

const App = () => {
    return (
        <RouterProvider router={createBrowserRouter([
            {
                path : "/",
                element : <LayoutWrapper/>,
                children : [
                    /** 렌딩 페이지 */
                    {
                        index : true,
                        element : <IndexPageView/>
                    },
                    /** 모임 관련 */
                    {
                        path : "space",
                        children : [
                            /** 모임 생성 관련*/
                            {
                                /** 모임 생성 */
                                path : "create",
                                children : [
                                    {
                                        index : true,
                                        element : <CreateSpaceFormPageView/>, 
                                    },
                                    {
                                        path : ":roomId/:userId",
                                        loader : async ({ params }) => {
                                            await Promise.all([
                                                LoaderMyProfile(params.userId as string),
                                                LoaderSpaceInfo(params.roomId as string),
                                            ])
                                        },
                                        errorElement : <>error</>,
                                        children : [
                                            /** 모임 생성 완료 */
                                            {
                                                path : "complete",
                                                element : <CreateSpaceCompletePageView/>
                                            },
                                            /** 모임 생성 후 내 취향 입력 */
                                            {
                                                path : "mytaste",
                                                element : <MyTasteSpaceFormPageView/>
                                            }
                                        ]
                                    }

                                ]
                            },
                            /** 모임 초대장 관련 */
                            {
                                path : "invitation/:roomId",
                                loader : async ({ params }) => LoaderSpaceInfo(params.roomId as string),
                                children : [
                                    /** 초대장 페이지 */
                                    {
                                        index : true,
                                        element : <SpaceInvitationPageView/>,
                                    },
                                    /** 초대 받은 유저가 프로필 정보 및 취향 입력하는 form 페이지 */
                                    {
                                        path : "myinfo",
                                        element : <SpaceInvitationFormPageView/>
                                    }
                                ]
                            },
                            /** 모임 방 관련 */
                            {
                                path : "room",
                                children : [
                                    {
                                        /** 모임 방 */
                                        path : ":roomId/:userId",
                                        loader : async ({ params }) => LoaderSpaceInfo(params.roomId as string),
                                        element : <SpacePageRoomView/>,
                                    }
                                ]
                            },
                        ]
                    },
                ]
            }
        ], { basename: import.meta.env.BASE_URL })} 
        />
    )
}

export default App
