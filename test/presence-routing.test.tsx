import { fireEvent, render, screen } from "@testing-library/react"
import { Link, Outlet } from "react-router-dom"
import { expect, test, vi } from "vitest"
import App from "@/app"

vi.mock("@/app/spaceLoaders", () => ({
    spaceLoaders: { home: async () => null, voting: async () => null, tastes: async () => null },
}))
vi.mock("@/app/components/SpacePresenceLayout", () => ({ default: Outlet }))
vi.mock("@/app/components/SpaceRoomWrapper", () => ({ SpaceRoomWrapper: Outlet }))
vi.mock("@/pages/Room/SpaceRoomPageView", () => ({
    default: () => <Link to="/space/room/r/m/create">새 약속 만들기</Link>,
}))
vi.mock("@/pages/Room/SpaceRoomCreateFormPageView", () => ({
    default: () => <Link to="/space/voting/r/wating">취향 입력 완료</Link>,
}))
vi.mock("@/pages/Voting/SpaceVotingWatingPageView", () => ({
    default: () => <div>취향 수집</div>,
}))

test("모임 홈에서 새 약속을 만든 뒤 취향 수집 화면을 표시한다", async () => {
    window.history.replaceState(null, "", "/space/room/r/m")
    render(<App />)
    fireEvent.click(await screen.findByText("새 약속 만들기"))
    fireEvent.click(await screen.findByText("취향 입력 완료"))
    expect(await screen.findByText("취향 수집")).toBeTruthy()
})

test("장소 확정 후 모임 홈으로 이동한다", async () => {
    window.history.replaceState(null, "", "/space/voting/r/result/m/complete")
    render(<App />)
    fireEvent.click(await screen.findByText("약속 장소 확인하기"))
    expect(await screen.findByText("새 약속 만들기")).toBeTruthy()
})
