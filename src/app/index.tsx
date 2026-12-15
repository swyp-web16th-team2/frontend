import { RouterProvider, createBrowserRouter } from 'react-router-dom'

import "./css/globals.css"

import { LayoutWrapper } from './ui/LayoutWrapper'

import IndexPageView from '@/pages/home/IndexPageView'
import CreateSpaceFormPageView from '@/pages/space-create/CreateSpaceFormPageView'
import CreateSpaceCompletePageView from '@/pages/space-create/CreateSpaceCompletePageView'
import MyTasteSpaceFormPageView from '@/pages/space-create/MyTasteSpaceFormPageView'
import SpaceInvitationPageView from '@/pages/Invitation/SpaceInvitationPageView'
import SpaceInvitationFormProfilePageView from '@/pages/Invitation/SpaceInvitationFormProfilePageView'

import MyTasteSavedPageView from '@/pages/taste-input/MyTasteSavedPageView'
import SpaceVotingWatingPageView from '@/pages/Voting/SpaceVotingWatingPageView'
import SelectedProfilePageView from '@/pages/Invitation/SelectedProfilePageView'
import { LoaderRandomNickname } from '../entities/nicknames/loader/loader.random.nickname'
import SpaceInvitationFormMytastePageView from '@/pages/Invitation/SpaceInvitationFormMytastePageView'

import { LoaderSpaceTastesCollection } from '../entities/taste/loader/loader.space.tastes.collection'
import ErrorPageView from '@/pages/ErrorPageView'
import SpaceVotingEntrancePageView from '@/pages/Voting/SpaceVotingEntrancePageView'
import SpaceVotingProgressPageView from '@/pages/Voting/SpaceVotingProgressPageView'
import SpaceVotingCompletePageView from '@/pages/Voting/SpaceVotingCompletePageView'
import SpaceVotingCompleteWatingPageView from '@/pages/Voting/SpaceVotingCompleteWatingPageView'
import { LoaderSpaceHome } from '@/entities/space/loader/loader.space.home'
import { LoaderSpaceInfo } from '@/entities/space/loader/loader.space.info'
import { LoaderMyProfile } from '@/entities/profile/loader/loader.my.profile'
import { LoaderSpaceProfiles } from '@/entities/profile/loader/loader.space.profiles'
import SpaceVotingCompleteResultPageView from '@/pages/Voting/SpaceVotingCompleteResultPageView'
import SpaceRoomPageView from '@/pages/Room/SpaceRoomPageView'
import { SpaceRoomWrapper } from './components/SpaceRoomWrapper'
import SpaceRoomMapPageView from '@/pages/Room/SpaceRoomMapPageView'
import SpaceRoomHistoryPageView from '@/pages/Room/SpaceRoomHistoryPageView'
import SpaceRoomCreateFormPageView from '@/pages/Room/SpaceRoomCreateFormPageView'
import SpaceVotingConfirmationPageView from '@/pages/Voting/SpaceVotingConfirmationPageView'
import MeetingClosePageView from '@/pages/Room/MeetingClosePageView'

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
                                        children : [
                                            {
                                                index : true,
                                                element : <SpaceVotingProgressPageView/>,
                                            },
                                            {
                                                path : "complete",
                                                element : <SpaceVotingCompletePageView/>
                                            }
                                        ]
                                    },
                                    /** 투표 완료 */
                                    {
                                        path : "result/:meetingId",
                                        children : [
                                            /**  투표 완료 대기방 */
                                            {
                                                path : "wating",
                                                element : <SpaceVotingCompleteWatingPageView/>
                                            },
                                            /** 투표 장소 확정 방 */
                                            {
                                                path : "confirm",
                                                element : <SpaceVotingCompleteResultPageView/>
                                            },
                                            {
                                                path : "complete",
                                                element : <SpaceVotingConfirmationPageView/>
                                            }
                                        ]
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
                            /** 모임 홈 관련 */
                            {
                                path : "room/:roomId/:meetingId",
                                children : [
                                    {
                                        element : <SpaceRoomWrapper/>,
                                        children : [
                                            /** 모임 홈 */
                                            {
                                                index : true,
                                                loader : ({params}) => {
                                                    return LoaderSpaceHome(params.roomId as string, params.meetingId as string)
                                                },
                                                element :  <SpaceRoomPageView/>
                                            },
                                            /** 모임 지도 */
                                            {
                                                path : "map",
                                                element : <SpaceRoomMapPageView/>
                                            },
                                            /** 모임 히스토리 */
                                            {
                                                path : "history",
                                                element : <SpaceRoomHistoryPageView/>
                                            },
                                            {
                                                path : "close",
                                                element : <MeetingClosePageView/>
                                            }
                                        ]    
                                    },
                                    {
                                        path : "create",
                                        children : [
                                            {
                                                index : true,
                                                element : <SpaceRoomCreateFormPageView/>,
                                            },
                                            // {
                                            //     path : "mytaste",
                                            //     element : <LoopMyTasteSpaceFormPageView/>
                                            // }
                                        ]
                                    }
                                ]
                            }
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
