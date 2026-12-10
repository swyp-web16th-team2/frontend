import { RouterProvider, createBrowserRouter } from 'react-router-dom'

import "./css/globals.css"

import { LayoutWrapper } from './ui/LayoutWrapper'

import { LoaderSpaceInfo } from './loader/loader.space.info'
import { LoaderMyProfile } from './loader/loader.my.profile'
// import { LoaderRecommandPlaceCollection } from './loader/loader.recommand.place.collection'

import IndexPageView from '@/pages/IndexPageView'
import CreateSpaceFormPageView from '@/pages/CreateSpaceFormPageView'
// import SpaceVotingPageView from '@/pages/SpaceVotingPageView'
import CreateSpaceCompletePageView from '@/pages/CreateSpaceCompletePageView'
import MyTasteSpaceFormPageView from '@/pages/MyTasteSpaceFormPageView'
import SpaceInvitationPageView from '@/pages/Invitation/SpaceInvitationPageView'
import SpaceInvitationFormProfilePageView from '@/pages/Invitation/SpaceInvitationFormProfilePageView'
// import LoopCreateSpaceFormPageView from '@/pages/LoopCreateSpaceFormPageView'
// import LoopMyTasteSpaceFormPageView from '@/pages/LoopMyTasteSpaceFormPageView'
import MyTasteSavedPageView from '@/pages/MyTasteSavedPageView'
import SpaceVotingWatingPageView from '@/pages/Voting/SpaceVotingWatingPageView'
import SelectedProfilePageView from '@/pages/SelectedProfilePageView'
import { LoaderRandomNickname } from './loader/loader.random.nickname'
import SpaceInvitationFormMytastePageView from '@/pages/Invitation/SpaceInvitationFormMytastePageView'
import { LoaderSpaceProfiles } from './loader/loader.space.profiles'
import { LoaderSpaceTastesCollection } from './loader/loader.space.tastes.collection'
import ErrorPageView from '@/pages/ErrorPageView'
import SpaceVotingEntrancePageView from '@/pages/Voting/SpaceVotingEntrancePageView'
import SpaceVotingProgressPageView from '@/pages/Voting/SpaceVotingProgressPageView'
// import SpaceVotingEntrancePageView from '@/pages/SpaceVotingEntrancePageView'
// import SpaceVotingProgressPageView from '@/pages/SpaceVotingProgressPageView'
// import SpaceVotingCompletePageView from '@/pages/SpaceVotingCompletePageView'
// import SpaceVotingCompleteWatingPageView from '@/pages/SpaceVotingCompleteWatingPageView'
// import SpaceVotingCompleteResultPageView from '@/pages/SpaceVotingCompleteResultPageView'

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
                                    /** 닉네임, 모임명 입력 */
                                    {
                                        index : true,
                                        loader : async () =>  LoaderRandomNickname(),
                                        element : <CreateSpaceFormPageView/>, 
                                    },
                                    {
                                        path : ":roomId",
                                        loader : async ({params}) => LoaderSpaceInfo(params.roomId as string),
                                        children : [
                                            /** 모임 생성 완료 */
                                            {
                                                path : "complete",
                                                element : <CreateSpaceCompletePageView/>
                                            },
                                            /** 모임 생성 후 내 취향 입력 */
                                            {
                                                path : "mytaste",
                                                children : [
                                                    {
                                                        index : true,
                                                        element : <MyTasteSpaceFormPageView/>,
                                                    },
                                                    {
                                                        path : "saved",
                                                        element : <MyTasteSavedPageView/>
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                    // {
                                    //     path : ":userId",
                                    //     loader : async ({ params }) => LoaderMyProfile(params.userId as string),
                                    //     // errorElement : <>error</>,
                                    //     children : [
                                    //         /** 모임 초기 생성 */
                                    //         {
                                    //             path : ":roomId",
                                    //             children : [
                                    //                 /** 모임 생성 완료 */
                                    //                 {
                                    //                     path : "complete",
                                    //                     element : <CreateSpaceCompletePageView/>
                                    //                 },
                                    //                 /** 모임 생성 후 내 취향 입력 */
                                    //                 {
                                    //                     path : "mytaste",
                                    //                     children : [
                                    //                         {
                                    //                             index : true,
                                    //                             element : <MyTasteSpaceFormPageView/>,
                                    //                         },
                                    //                         {
                                    //                             path : "saved",
                                    //                             element : <MyTasteSavedPageView/>
                                    //                         }
                                    //                     ]
                                    //                 }
                                    //             ]
                                    //         },
                                    //         /** 모임 생성 반복 */
                                    //         {
                                    //             path : "loop",
                                    //             children : [
                                    //                 /** 모임 정보 입력 */
                                    //                 {
                                    //                     index : true,
                                    //                     element : <LoopCreateSpaceFormPageView/>
                                    //                 },
                                    //                 /** 모임 반복 생성 완료 */
                                    //                 {
                                    //                     path : ":roomId",
                                    //                     // loader : async ({params}) => LoaderSpaceInfo(params.roomId as string),
                                    //                     children : [
                                    //                         {
                                    //                             path : "complete",
                                    //                             element : <CreateSpaceCompletePageView/>,
                                    //                         },
                                    //                         {
                                    //                             path : "mytaste",
                                    //                             children : [
                                    //                                 {
                                    //                                     index : true,
                                    //                                     element : <LoopMyTasteSpaceFormPageView/>
                                    //                                 }
                                    //                             ]
                                    //                         }
                                    //                     ]
                                    //                 }
                                    //             ]
                                    //         }
                                    //     ]
                                    // },
                                ]
                            },
                            /** 약속 장소 투표방 관련 */
                            {
                                path : "voting/:roomId",
                                loader : async ({params}) => {
                                    await Promise.all([
                                        LoaderSpaceInfo(params.roomId as string),
                                        // LoaderMyProfile(params.roomId as string),
                                        LoaderSpaceProfiles(params.roomId as string)
                                    ])
                                },
                                children : [
                                    /** 취향 수집중 */
                                    {
                                        path : "wating",
                                        loader : ({params}) => LoaderSpaceTastesCollection(params.roomId as string),
                                        element : <SpaceVotingWatingPageView/>
                                    },
                                    /** 투표방 입구 */
                                    {
                                        path : "entrance/:meetingId",
                                        element : <SpaceVotingEntrancePageView/>
                                    },
                                    /** 투표방 */
                                    {
                                        path : "progress/:meetingId",
                                        element : <SpaceVotingProgressPageView/>
                                    }
                                ]
                            },
                            /** 모임 초대장 관련 */
                            {
                                path : "invitation/:roomId",
                                loader : async ({params}) => LoaderSpaceInfo(params.roomId as string),
                                children : [
                                    /** 초대장 페이지 */
                                    {
                                        index : true,
                                        element : <SpaceInvitationPageView/>,
                                    },
                                    {
                                        path : "profiles",
                                        element : <SelectedProfilePageView/>
                                    },
                                    /** 초대 받은 유저가 프로필 정보 및 취향 입력하는 form 페이지 */
                                    {
                                        path : "form",
                                        children : [
                                            {
                                                path : "profile",
                                                loader : async () =>  LoaderRandomNickname(),
                                                element : <SpaceInvitationFormProfilePageView/>,
                                            },
                                            {
                                                path : "mytaste",
                                                loader : async ({params}) => LoaderMyProfile(params.roomId as string),
                                                children : [
                                                    {
                                                        index : true,
                                                        element : <SpaceInvitationFormMytastePageView/>,
                                                    },
                                                    {
                                                        path : "saved",
                                                        element : <MyTasteSavedPageView/>
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                ]
                            },

                            // /** 투표 관련 */
                            // {
                            //     path : "voting/:roomId/:userId",
                            //     // loader : async ({params}) => {
                            //     //     await Promise.all([
                            //     //         LoaderSpaceInfo(params.roomId as string),
                            //     //         LoaderMyProfile(params.userId as string),
                            //     //     ])
                            //     // },
                            //     children : [
                            //         /** 대기방 */
                            //         {
                            //             path : "wating",
                            //             element : <SpaceVotingWatingPageView/>,
                            //         },
                            //         /** 투표 참여하기 (추천 장소 목록) */
                            //         {
                            //             path : "entrance",
                            //             // loader : async ({params}) => LoaderRecommandPlaceCollection(params.roomId as string),
                            //             element : <SpaceVotingEntrancePageView/>
                            //         },
                            //         /** 약속 장소 후보 투표 */
                            //         {
                            //             path : "progress",
                            //             element : <SpaceVotingProgressPageView/>
                            //         },
                            //         /** 투표 완료 페이지 */
                            //         {
                            //             path : "complete",
                            //             children : [
                            //                 {
                            //                     index : true,
                            //                     element : <SpaceVotingCompletePageView/>,
                            //                 },
                            //                 {
                            //                     path : "wating",
                            //                     element : <SpaceVotingCompleteWatingPageView/>
                            //                 },
                            //                 {
                            //                     path : "result",
                            //                     element : <SpaceVotingCompleteResultPageView/>
                            //                 }
                            //             ]
                            //         }
                            //     ]
                            // },
                            // /** 모임 방 관련 */
                            // {
                            //     path : "room/:roomId/:userId",
                            //     element : <SpaceVotingPageView/>,
                            // },
                        ]
                    },
                    /** 에러 페이지 */
                    {
                       path : "*",
                       element : <ErrorPageView/>
                    }
                ]
            }
        ], { basename: import.meta.env.BASE_URL })} 
        />
    )
}

export default App
