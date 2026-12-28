import SpacePresenceLayout from "@/app/components/SpacePresenceLayout"
import { useOnlineProfiles } from "@/entities/space/hooks/useSpaceAccessSocketHook"
import { createMemoryRouter, RouterProvider } from "react-router-dom"
import { Fetch, io } from "socket.io-client"
import { act, render, screen, within } from "@testing-library/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { InvitationProfiles } from "@/widgets/Invitation/Invitation.Profiles"

const socketUrl = "https://socket.example.test"

beforeEach(() => {
    vi.stubEnv("VITE_LETTER_SHARED_SOCKET_URL", socketUrl)
})

afterEach(() => {
    vi.unstubAllEnvs()
})

const socket = vi.hoisted(() => ({
    on: vi.fn(), emit: vi.fn(), off: vi.fn(), connect: vi.fn(), disconnect: vi.fn(),
}))
const session = vi.hoisted(() => ({ sessionVerified: true, me: { profile: { spaceId: "r", id: "a" } } }))
vi.mock("@/entities/profile/hooks/useMyProfileHook", () => ({ useMyProfileHook: () => session }))
const getProfiles = vi.hoisted(() => vi.fn())
vi.mock("socket.io-client", async original => ({
    ...await original<typeof import("socket.io-client")>(),
    io: vi.fn(() => socket),
}))
vi.mock("@/entities/profile/api/api.get.space.profiles", () => ({ API_GET_SPACE_PROFILES: getProfiles }))
vi.mock("@/entities/space/hooks/useSpaceInqueryHook", () => ({
    useSpaceInqueryHook: () => ({ spaceInquery: { spaceId: "r" } }),
}))

test("프로필 선택 화면에서 접속 목록을 교체하고 새 멤버를 조회한다", async () => {
    const first = { id: "a", nickname: "명랑한다람쥐", isHost: true }
    const second = { id: "b", nickname: "따뜻한쿼카" }
    getProfiles.mockResolvedValueOnce({ profiles: [first] }).mockResolvedValue({ profiles: [first, second] })
    const client = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity, refetchOnMount: false } } })
    client.setQueryData([import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY, "r"], { profiles: [] })
    render(<QueryClientProvider client={client}>
        <MemoryRouter initialEntries={["/space/invitation/r/profiles"]}>
            <Routes><Route path="/space/invitation/:roomId/profiles" element={<InvitationProfiles />} /></Routes>
        </MemoryRouter>
    </QueryClientProvider>)
    await screen.findByText(first.nickname)
    expect(io).toHaveBeenCalledWith(socketUrl, expect.objectContaining({
        transports: [Fetch], upgrade: false, withCredentials: false, forceNew: true,
    }))
    const handler = (name: string) => socket.on.mock.calls.find(([event]) => event === name)![1]
    act(() => handler("connect")())
    const ack = socket.emit.mock.calls[0][2]
    act(() => ack({ subscribed: true, spaceId: "r", onlineProfileIds: ["a"] }))
    const row = (name: string) => within(screen.getByText(name).closest("li")!)
    expect(row(first.nickname).getByLabelText("접속 중")).toBeTruthy()
    const update = handler("space:presence:updated")
    act(() => update({ spaceId: "r", onlineProfileIds: ["b"] }))
    await screen.findByText(second.nickname)
    expect(row(first.nickname).getByLabelText("오프라인")).toBeTruthy()
    expect(row(second.nickname).getByLabelText("접속 중")).toBeTruthy()
    act(() => update({ spaceId: "r", onlineProfileIds: [] }))
    expect(screen.getAllByLabelText("오프라인")).toHaveLength(2)
    expect(getProfiles).toHaveBeenCalledTimes(2)
})

test("같은 모임의 투표와 홈은 연결을 공유하고 방 변경과 이탈 시 정리한다", async () => {
    vi.clearAllMocks()
    function Members() {
        const online = useOnlineProfiles()
        return <div>{online.has("a") ? "접속 중" : "오프라인"}</div>
    }
    const router = createMemoryRouter([
        ...["/space/voting/:roomId", "/space/room/:roomId/:meetingId"].map(path => ({
            path, Component: SpacePresenceLayout, children: [{ index: true, Component: Members }, { path: "*", Component: Members }],
        })),
        { path: "/", element: <div>시작</div> },
    ], { initialEntries: ["/space/voting/r/entrance/m"] })
    render(<RouterProvider router={router} />)
    const navigate = (url: string) => act(async () => { await router.navigate(url) })
    const connect = socket.on.mock.calls.find(([name]) => name === "connect")![1]
    act(() => connect())
    act(() => socket.emit.mock.calls[0][2]({ subscribed: true, spaceId: "r", onlineProfileIds: ["a"] }))
    await navigate("/space/voting/r/progress/m")
    await navigate("/space/voting/r/result/m/complete")
    await navigate("/space/room/r/m")
    await navigate("/space/room/r/m/map")
    expect(screen.getByText("접속 중")).toBeTruthy()
    expect(io).toHaveBeenCalledTimes(1)
    expect(io).toHaveBeenCalledWith(socketUrl, expect.objectContaining({ withCredentials: true }))
    expect(socket.disconnect).not.toHaveBeenCalled()
    session.me.profile.spaceId = "other"
    await navigate("/space/room/other/m")
    session.me.profile.spaceId = "r"
    expect(screen.getByText("오프라인")).toBeTruthy()
    expect(io).toHaveBeenCalledTimes(2)
    expect(socket.disconnect).toHaveBeenCalledTimes(1)
    await navigate("/")
    expect(socket.disconnect).toHaveBeenCalledTimes(2)
})

test("페이지 종료 시 연결을 끊고 캐시 복원 시 재연결해 구독한다", () => {
    vi.clearAllMocks()
    const { unmount } = render(
        <MemoryRouter initialEntries={["/space/voting/r/wating"]}>
            <Routes>
                <Route path="/space/voting/:roomId/wating" element={<SpacePresenceLayout />} />
            </Routes>
        </MemoryRouter>
    )
    const connect = socket.on.mock.calls.find(([name]) => name === "connect")![1]
    act(() => connect())
    window.dispatchEvent(new PageTransitionEvent("pageshow"))
    expect(socket.connect).not.toHaveBeenCalled()
    window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true }))
    expect(socket.disconnect).toHaveBeenCalledOnce()
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }))
    expect(socket.connect).toHaveBeenCalledOnce()
    act(() => connect())
    expect(socket.emit).toHaveBeenCalledTimes(2)
    window.dispatchEvent(new PageTransitionEvent("pagehide"))
    expect(socket.disconnect).toHaveBeenCalledTimes(2)
    unmount()
    socket.disconnect.mockClear()
    window.dispatchEvent(new PageTransitionEvent("pagehide"))
    expect(socket.disconnect).not.toHaveBeenCalled()
})

test("세션 확인 전과 다른 모임에서는 연결하지 않고 로그인과 세션 만료에 대응한다", () => {
    vi.clearAllMocks()
    const page = () => (
        <MemoryRouter initialEntries={["/space/voting/r/wating"]}>
            <Routes>
                <Route path="/space/voting/:roomId/wating" element={<SpacePresenceLayout />} />
            </Routes>
        </MemoryRouter>
    )
    session.sessionVerified = false
    const view = render(page())
    expect(io).not.toHaveBeenCalled()
    session.sessionVerified = true
    session.me.profile.spaceId = "other"
    view.rerender(page())
    expect(io).not.toHaveBeenCalled()
    session.me.profile.spaceId = "r"
    view.rerender(page())
    expect(io).toHaveBeenCalledOnce()
    session.sessionVerified = false
    view.rerender(page())
    expect(socket.disconnect).toHaveBeenCalledOnce()
    session.sessionVerified = true
})

test("프로필 선택 소켓의 실제 첫 요청은 세션 쿠키를 제외한다", async () => {
    getProfiles.mockResolvedValueOnce({ profiles: [] })
    const actual = await vi.importActual<typeof import("socket.io-client")>("socket.io-client")
    const request = vi.fn(() => new Promise<Response>(() => {}))
    vi.stubGlobal("fetch", request)
    vi.mocked(io).mockImplementationOnce(actual.io)
    try {
        const client = new QueryClient()
        const view = render(
            <QueryClientProvider client={client}>
                <MemoryRouter initialEntries={["/space/invitation/r/profiles"]}>
                    <Routes><Route path="/space/invitation/:roomId/profiles" element={<InvitationProfiles />} /></Routes>
                </MemoryRouter>
            </QueryClientProvider>
        )
        expect(request).toHaveBeenCalledWith(expect.stringContaining("transport=polling"),
            expect.objectContaining({ credentials: "omit" }))
        view.unmount()
    } finally {
        vi.unstubAllGlobals()
    }
})
