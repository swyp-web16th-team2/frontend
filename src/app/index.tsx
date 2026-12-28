import { useEffect, type ComponentType } from 'react'
import { LoadingSpinner } from '@/shared/ui/LoadingSpinner'
import { RouterProvider, createBrowserRouter, useLocation, useRouteError } from 'react-router-dom'

import "./css/globals.css"

import IndexPageView from '@/pages/home/IndexPageView'
import ErrorPageView from '@/pages/ErrorPageView'
import type { LoaderFunctionArgs } from 'react-router-dom'
import type { spaceLoaders } from './spaceLoaders'

const spaceLoader = (key: keyof typeof spaceLoaders) => async (args: LoaderFunctionArgs) => {
    const { spaceLoaders } = await import('./spaceLoaders')
    return spaceLoaders[key](args)
}

const lazyPage = (load: () => Promise<{ default: ComponentType }>) => ({
    Component: async () => (await load()).default,
})

// React Router가 로드한 lazy 속성을 비우므로 라우트마다 새 객체를 만든다.
const lazyPresenceLayout = () => lazyPage(() => import('./components/SpacePresenceLayout'))

function RouteErrorPage() {
    const error = useRouteError()
    const { pathname } = useLocation()
    useEffect(() => {
        if (import.meta.env.DEV) console.error("라우트 오류", pathname, error)
    }, [pathname, error])
    return <ErrorPageView reload />
}

const App = () => {
    return (
        <RouterProvider router={createBrowserRouter([
            {
                path : "/",
                errorElement: <RouteErrorPage/>,
                hydrateFallbackElement : (
                    <div className="grid min-h-dvh place-items-center" role="status" aria-label="로딩 중">
                        <LoadingSpinner/>
                    </div>
                ),
                children : [
                    /** 렌딩 페이지 */
                    {
                        index : true,
                        element : <IndexPageView/>
                    },
                    /** 모임 관련 */
                    {
                        path : "space",
                        lazy : { Component: async () => (await import('./ui/LayoutWrapper')).LayoutWrapper },
                        children : [
                            /** 모임 생성 관련*/
                            {
                                /** 모임 생성 */
                                path : "create",
                                children : [
                                    /** 닉네임, 모임명 입력 */
                                    {
                                        index : true,
                                        loader : spaceLoader('nickname'),
                                        lazy : lazyPage(() => import('@/pages/space-create/CreateSpaceFormPageView')),
                                    },
                                    {
                                        path : ":roomId",
                                        loader : spaceLoader('info'),
                                        children : [
                                            /** 모임 생성 완료 */
                                            {
                                                path : "complete",
                                                lazy : lazyPage(() => import('@/pages/space-create/CreateSpaceCompletePageView'))
                                            },
                                            /** 모임 생성 후 내 취향 입력 */
                                            {
                                                path : "mytaste",
                                                children : [
                                                    {
                                                        index : true,
                                                        lazy : lazyPage(() => import('@/pages/space-create/MyTasteSpaceFormPageView')),
                                                    },
                                                    {
                                                        path : "saved",
                                                        lazy : lazyPage(() => import('@/pages/taste-input/MyTasteSavedPageView'))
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
                                lazy : lazyPresenceLayout(),
                                loader : spaceLoader('voting'),
                                children : [
                                    /** 취향 수집중 */
                                    {
                                        path : "wating",
                                        loader : spaceLoader('tastes'),
                                        lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingWatingPageView'))
                                    },
                                    /** 투표방 입구 */
                                    {
                                        path : "entrance/:meetingId",
                                        lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingEntrancePageView'))
                                    },
                                    /** 투표방 */
                                    {
                                        path : "progress/:meetingId",
                                        children : [
                                            {
                                                index : true,
                                                lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingProgressPageView')),
                                            },
                                            {
                                                path : "complete",
                                                lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingCompletePageView'))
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
                                                lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingCompleteWatingPageView'))
                                            },
                                            /** 투표 장소 확정 방 */
                                            {
                                                path : "confirm",
                                                lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingCompleteResultPageView'))
                                            },
                                            {
                                                path : "complete",
                                                lazy : lazyPage(() => import('@/pages/Voting/SpaceVotingConfirmationPageView'))
                                            }
                                        ]
                                    }
                                ]
                            },
                            /** 모임 초대장 관련 */
                            {
                                path : "invitation/:roomId",
                                loader : spaceLoader('info'),
                                children : [
                                    /** 초대장 페이지 */
                                    {

                                        index : true,
                                        lazy : lazyPage(() => import('@/pages/Invitation/SpaceInvitationPageView')),
                                    },
                                    {
                                        path : "profiles",
                                        lazy : lazyPage(() => import('@/pages/Invitation/SelectedProfilePageView'))
                                    },
                                    /** 초대 받은 유저가 프로필 정보 및 취향 입력하는 form 페이지 */
                                    {
                                        path : "form",
                                        children : [
                                            {
                                                path : "profile",
                                                loader : spaceLoader('nickname'),
                                                lazy : lazyPage(() => import('@/pages/Invitation/SpaceInvitationFormProfilePageView')),
                                            },
                                            {
                                                path : "mytaste",
                                                loader : spaceLoader('profile'),
                                                children : [
                                                    {
                                                        index : true,
                                                        lazy : lazyPage(() => import('@/pages/Invitation/SpaceInvitationFormMytastePageView')),
                                                    },
                                                    {
                                                        path : "saved",
                                                        lazy : lazyPage(() => import('@/pages/taste-input/MyTasteSavedPageView'))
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
                                lazy : lazyPresenceLayout(),
                                children : [
                                    {
                                        lazy : { Component: async () => (await import("./components/SpaceRoomWrapper")).SpaceRoomWrapper },
                                        children : [
                                            /** 모임 홈 */
                                            {
                                                index : true,
                                                loader : spaceLoader('home'),
                                                lazy : lazyPage(() => import('@/pages/Room/SpaceRoomPageView'))
                                            },
                                            /** 모임 지도 */
                                            {
                                                path : "map",
                                                lazy : lazyPage(() => import('@/pages/Room/SpaceRoomMapPageView'))
                                            },
                                            /** 모임 히스토리 */
                                            {
                                                path : "history",
                                                lazy : lazyPage(() => import('@/pages/Room/SpaceRoomHistoryPageView'))
                                            }
                                        ]
                                    },
                                    {
                                        path : "create",
                                        children : [
                                            {
                                                index : true,
                                                lazy : lazyPage(() => import('@/pages/Room/SpaceRoomCreateFormPageView')),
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
