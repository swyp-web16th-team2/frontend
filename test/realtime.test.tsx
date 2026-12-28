import SpacePresenceLayout from "@/app/components/SpacePresenceLayout"
import { VotingProgress } from "@/widgets/Voting/Voting.Progress"
import { SubmitErrorToast } from "@/shared/ui/SubmitErrorToast"
import { BtnLetterShare } from "@/features/invitation/Button.LetterShare"
import { CardTitle } from "@/entities/voting/ui/Card.Title"
import { beforeEach, expect, test, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { button } from './form'
import { usePopupLetterSharedHook } from '@/entities/space/hooks/usePopupLetterSharedHook'
import { VotingWating } from '@/widgets/Voting/Voting.Wating'
import { VotingCompleteWating } from '@/widgets/Voting/Voting.CompleteWating'
import { useVotingProgressStore } from '@/features/place-voting/useVotingProgressStore'
import { ButtonSubmitVoting } from '@/features/place-voting/Button.SubmitVoting'
import { ButtonSubmitVotingConfirm } from '@/features/place-voting/Button.SubmitVotingConfirm'
import SpaceVotingConfirmationPageView from '@/pages/Voting/SpaceVotingConfirmationPageView'
import { LayerVotingComplete } from '@/widgets/Voting/Layer.VotingComplete'

const socket = vi.hoisted(() => ({
  on: vi.fn<(event: string, listener: (payload?: unknown) => void) => void>(), off: vi.fn(), disconnect: vi.fn(),
  emit: vi.fn((_event: string, _room: string, ack: (status: { subscribed: boolean }) => void) => ack({ subscribed: true })),
}))
type Tally = Partial<Pick<ReturnType<typeof import('@/entities/voting/hooks/useVotingCandidatesHook').useVotingCandidatesHook>,
  'submittedBallotCount' | 'canCloseVoting' | 'allMembersVoted' | 'votingEndsAt' | 'meetingStatus'>>

const api = vi.hoisted(() => ({
  shareStatus: vi.fn<() => Promise<{ sharedAt: string | null }>>(),
  navigation: vi.fn(), refetch: vi.fn(), start: vi.fn(), ballot: vi.fn(), confirm: vi.fn(),
  collection: { completedMembers: 0, expectedMembers: 4, meetingStatus: 'COLLECTING', meetingId: 'm', votingAutoStartAt: '' },
  isHost: true, members: 4, tally: {} as Tally, close: vi.fn(), applyVotingClose: vi.fn(),
}))
vi.mock('@/features/invitation/Button.SpaceFormHeaderShare', () => ({
  BtnSpaceFormHeaderShare: () => <button>공유하기</button>,
}))
const presenceSocket = vi.hoisted(() => ({
  on: vi.fn<(event: string, listener: (payload?: unknown) => void) => void>(),
  off: vi.fn(), disconnect: vi.fn(), emit: vi.fn(),
}))
vi.mock('socket.io-client', () => ({
  io: (_url: string, options: { path: string }) => options.path === '/api/socket.io' ? presenceSocket : socket,
}))
vi.mock('react-router-dom', async original => ({ ...await original(), useParams: vi.fn() }))
vi.mock('@/shared/hooks/useNavigateHook', () => ({ useNavigateHook: () => api }))
vi.mock('@/entities/space/hooks/useSpaceInqueryHook', () => ({
  useSpaceInqueryHook: () => ({
    spaceInquery: { spaceId: 'r', meeting: { id: 'm', name: '저녁', expectedMembers: api.members, currentMembers: api.members, scheduledAt: '2030-05-10T09:00:00Z' } },
    RefetchSpaceImnquery: api.refetch,
  }),
}))
vi.mock('@/entities/profile/hooks/useMyProfileHook', () => ({
  useMyProfileHook: () => ({ sessionVerified: true, me: { profile: { id: "a", spaceId: "r", isHost: api.isHost } } }),
}))
vi.mock('@/entities/taste/hooks/useVotingTasteCollectionHook', () => ({
  useVotingTasteCollectionHook: () => ({
    tasteCollection: api.collection, mambers: [], RefetchTastesCollection: api.refetch,
    canStartVoting: api.isHost && api.collection.completedMembers >= 2,
  }),
}))
vi.mock('@/entities/voting/hooks/useVotingCandidatesHook', () => ({
  useVotingCandidatesHook: () => ({ ...api.tally, applyVotingClose: api.applyVotingClose, candidates: [], RefetchCandidates: api.refetch, winningCandidates: [{ id: 'winner' }] }),
}))
vi.mock('@/entities/voting/api/api.post.voting.close', () => ({ API_POST_VOTING_CLOSE: api.close }))
vi.mock('@/entities/voting/api/api.post.voting.start', () => ({ API_POST_VOTING_START: api.start }))
vi.mock('@/entities/voting/api/api.put.voting.ballot', () => ({ API_PUT_VOTING_BALLOT: api.ballot }))
vi.mock('@/entities/voting/api/api.post.voting.confirm', () => ({ API_POST_VOTING_CONFIRM: api.confirm }))
vi.mock('@/entities/kakaoShared/api/api.get.isKakaoShared', () => ({ API_GET_IS_KAKAO_SHARED: api.shareStatus }))

beforeEach(() => {
  api.shareStatus.mockResolvedValue({ sharedAt: null })
  vi.mocked(useParams).mockReturnValue({ roomId: 'r', meetingId: 'm' })
  api.isHost = true
  api.tally = {}
  api.members = 4
  useVotingProgressStore.getState().UnInit()
})

// 서버 대신 앱이 등록한 소켓 핸들러에 이벤트를 전달한다.
function receive(event: string, payload?: unknown) {
  const handler = socket.on.mock.calls.find(([name]) => name === event)?.[1]
  if (!handler) throw new Error('등록되지 않은 소켓 이벤트 ' + event)
  act(() => handler(payload))
}
const update = (trigger: string) => receive('meeting:collecting:updated', { trigger, meetingId: 'm', spaceId: 'r' })

function sharePopup() {
  const successCallback = vi.fn()
  const popupHideCallback = vi.fn()
  function Popup() {
    const { PopupElement } = usePopupLetterSharedHook({
      isOpen: true, successCallback, popupHideCallback,
      captureLetterPaper: async () => 'data:image/png;base64,AA==',
    })
    return <PopupElement />
  }
  render(<Popup />)
  return { successCallback, popupHideCallback }
}

function stubKakaoShare() {
  const sendDefault = vi.fn()
  vi.stubGlobal('Kakao', {
    isInitialized: () => true,
    Share: { sendDefault, uploadImage: async () => ({ infos: { original: { url: 'https://example.org/card.png', width: 300, height: 400 } } }) },
  })
  vi.stubGlobal('DataTransfer', class {
    files: File[] = []
    items = { add: (file: File) => { this.files.push(file) } }
  })
  return sendDefault
}

test('반복 재연결마다 방을 재구독하고 공유 성공 시 한 번만 팝업을 닫는다', async () => {
  const sendDefault = stubKakaoShare()
  const { successCallback, popupHideCallback } = sharePopup()
  expect(socket.on.mock.calls.filter(([name]) => name === 'connect_error')).toHaveLength(1)
  receive('connect')
  expect(socket.emit).toHaveBeenCalledWith('kakao:share:subscribe', 'r', expect.any(Function))
  for (let i = 0; i < 2; i++) {
    socket.emit.mockClear()
    receive('connect')
    expect(socket.emit).toHaveBeenCalledExactlyOnceWith('kakao:share:subscribe', 'r', expect.any(Function))
  }
  for (const event of ['connect_error', 'kakao:share:success']) {
    expect(socket.on.mock.calls.filter(([name]) => name === event)).toHaveLength(1)
  }
  await waitFor(() => expect(button('카카오톡').disabled).toBe(false))
  fireEvent.click(button('카카오톡'))
  expect(sendDefault).toHaveBeenCalledWith(expect.objectContaining({
    objectType: 'feed', serverCallbackArgs: { shareRequestId: 'r' },
    content: expect.objectContaining({ link: expect.objectContaining({ webUrl: location.origin + '/space/invitation/r' }) }),
  }))
  expect(successCallback).not.toHaveBeenCalled()
  receive('kakao:share:success', { sharedAt: new Date().toISOString() })
  expect(successCallback).toHaveBeenCalledOnce()
  expect(popupHideCallback).toHaveBeenCalledOnce()
})

test('재연결 시 첫 공유 기록을 복구하고 뒤늦은 성공 이벤트는 중복 처리하지 않는다', async () => {
  stubKakaoShare()
  const { successCallback, popupHideCallback } = sharePopup()
  receive('connect')
  await waitFor(() => expect(button('카카오톡').disabled).toBe(false))
  fireEvent.click(button('카카오톡'))
  expect(successCallback).not.toHaveBeenCalled()
  const sharedAt = new Date().toISOString()
  api.shareStatus.mockResolvedValue({ sharedAt })
  receive('connect')
  await waitFor(() => expect(successCallback).toHaveBeenCalledOnce())
  receive('kakao:share:success', { sharedAt })
  expect(successCallback).toHaveBeenCalledOnce()
  expect(popupHideCallback).toHaveBeenCalledOnce()
})

// 클립보드를 지원하는 환경에서 현재 모임 ID가 포함된 초대 링크를 복사하고 성공 콜백을 호출하는지 확인한다.
test('클립보드에 초대 URL을 복사한다', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  const { successCallback } = sharePopup()
  fireEvent.click(button('URL 복사'))
  await waitFor(() => expect(successCallback).toHaveBeenCalledOnce())
  expect(writeText).toHaveBeenCalledWith(location.origin + '/space/invitation/r')
})

// 가상 시계로 마감 시각을 넘긴다. 4명 중 1명만 입력하면 대기하고 2명 또는 3명이 입력하면 투표를 한 번만 시작해야 한다.
test.each([1, 2, 3])('4명 중 %i명 입력 시 마감 전후 자동 시작 조건', async completedMembers => {
  vi.useFakeTimers()
  api.collection = {
    meetingId: 'm', meetingStatus: 'COLLECTING', completedMembers, expectedMembers: 4,
    votingAutoStartAt: new Date(Date.now() + 2000).toISOString(),
  }
  render(<VotingWating />)
  await act(() => vi.advanceTimersByTimeAsync(1000))
  expect(api.start).not.toHaveBeenCalled()
  await act(() => vi.advanceTimersByTimeAsync(3000))
  expect(api.start).toHaveBeenCalledTimes(completedMembers >= 2 ? 1 : 0)
  if (completedMembers >= 2) {
    expect(api.start).toHaveBeenCalledWith('r', 'm')
    expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/entrance/m')
  } else expect(api.navigation).not.toHaveBeenCalled()
})

test('모임원은 두 번째 멤버가 입력을 완료하면 모임장의 투표 시작 가능 안내를 본다', () => {
  api.isHost = false
  api.collection = { ...api.collection, completedMembers: 1, votingAutoStartAt: '' }
  const { rerender } = render(<VotingWating />)
  expect(screen.getByText('다른 멤버들의 취향 입력을 기다리고 있어요!')).toBeTruthy()

  api.collection.completedMembers = 2
  rerender(<VotingWating />)
  expect(screen.getByText('지금부터 리더가 투표를 시작할 수 있어요!')).toBeTruthy()
  expect(screen.queryByRole('button', { name: '투표 시작하기' })).toBeNull()
})

// 멤버 화면은 입력 변경 시 취향을 다시 조회하고, 투표 시작 시 입구로 이동한 뒤 화면을 떠나면 소켓을 끊어야 한다.
test('멤버는 취향 입력 갱신 후 투표 시작 신호로 입장한다', () => {
  api.isHost = false
  api.collection = { ...api.collection, completedMembers: 0, votingAutoStartAt: "" }
  const { unmount } = render(
    <MemoryRouter initialEntries={["/space/voting/r/wating"]}>
      <Routes>
        <Route path="/space/voting/:roomId" element={<SpacePresenceLayout />}>
          <Route path="wating" element={<VotingWating />} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
  const connect = presenceSocket.on.mock.calls.find(([event]) => event === 'connect')![1]
  act(() => connect())
  expect(presenceSocket.emit).toHaveBeenCalledWith('space:presence:subscribe', 'r', expect.any(Function))
  receive('connect')
  expect(socket.emit).toHaveBeenCalledWith('meeting:collecting:subscribe', 'r', expect.any(Function))
  update('input_updated')
  expect(api.refetch).toHaveBeenCalledTimes(2)
  update('voting_started')
  expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/entrance/m')
  unmount()
  expect(presenceSocket.disconnect).toHaveBeenCalledOnce()
  expect(socket.disconnect).toHaveBeenCalledOnce()
})

// 각 행은 [후보 수, 최대 선택 수]다. 모든 후보를 눌러도 4개 이하는 1표, 5~8개는 2표, 9개 이상은 3표까지만 전송해야 한다.
test.each([[2, 1], [4, 1], [5, 2], [8, 2], [9, 3]])('후보 %i개일 때 최대 %i표를 제출한다', async (count, limit) => {
  const store = useVotingProgressStore.getState()
  store.SetVotingTotal(count)
  const ids = Array.from({ length: count }, (_, i) => 'place-' + i)
  ids.forEach((id, i) => store.SelectedVoting(i, id))
  render(<ButtonSubmitVoting />)
  fireEvent.click(button('이렇게 투표할게요'))
  expect(screen.getByText(new RegExp('내가 선택한 ' + limit + '곳에'))).toBeTruthy()
  fireEvent.click(button('투표하기'))
  await waitFor(() => expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/progress/m/complete'))
  expect(api.ballot).toHaveBeenCalledWith('r', 'm', ids.slice(0, limit))
  expect(api.refetch).toHaveBeenCalledOnce()
})

// 제출 직후에는 모두 대기방으로 간다. 투표 종료 시 모임장만 확정 화면으로, 장소 확정 시 멤버만 안내 화면으로 이동해야 한다.
test.each([true, false])('투표 완료 후 대기방과 역할별 소켓 이동 (모임장 %s)', isHost => {
  api.isHost = isHost
  render(<MemoryRouter><LayerVotingComplete /></MemoryRouter>)
  expect(screen.getByRole('link', { name: '확인' }).getAttribute('href')).toBe('/space/voting/r/result/m/wating')
  render(<VotingCompleteWating />)
  if (!isHost) expect(screen.getByText('다른 멤버들의 투표를 기다리고 있어요!')).toBeTruthy()
  receive('connect')
  expect(socket.emit).toHaveBeenCalledWith('meeting:collecting:subscribe', 'r', expect.any(Function))
  update('ballot_updated')
  expect(api.refetch).toHaveBeenCalledTimes(2)
  expect(api.navigation).not.toHaveBeenCalled()
  update('voting_closed')
  if (isHost) expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/result/m/confirm')
  else expect(api.navigation).not.toHaveBeenCalled()
  update('place_confirmed')
  if (!isHost) expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/result/m/complete')
  expect(api.navigation).toHaveBeenCalledOnce()
})

// 모임장이 확인 팝업에서 장소를 확정하면 선택한 후보 ID를 전송하고 해당 약속의 홈으로 이동해야 한다.
test('모임장이 장소를 확정하면 모임홈으로 이동한다', async () => {
  render(<ButtonSubmitVotingConfirm />)
  fireEvent.click(button('이 장소로 확정할게요!'))
  fireEvent.click(button('장소 확정하기'))
  await waitFor(() => expect(api.navigation).toHaveBeenCalledWith('/space/room/r/m'))
  expect(api.confirm).toHaveBeenCalledWith('r', 'm', 'winner')
})

// 2~8명 각각에 대해 절반(소수점 버림)이 투표하면 한 명 더 필요하다고 안내하고, 서버가 종료를 허용하면 확정 화면으로 이동할 수 있어야 한다.
test.each([2, 3, 4, 5, 6, 7, 8])('%i명 중 절반이 투표하면 조기 종료 안내를 표시하고 서버가 허용할 때 종료한다', async members => {
  api.members = members
  api.tally = { submittedBallotCount: Math.floor(members / 2), canCloseVoting: false }
  const view = render(<VotingCompleteWating />)
  expect((await screen.findByRole<HTMLButtonElement>('button', { name: '투표 종료하기' })).disabled).toBe(true)
  expect(screen.getByText(/한 명 더 투표하면/)).toBeTruthy()
  expect(screen.getByText(/투표를 진행하고 있어요/)).toBeTruthy()
  api.tally = { submittedBallotCount: members, canCloseVoting: true, allMembersVoted: true }
  view.rerender(<VotingCompleteWating />)
  expect(screen.getByText(/모두 투표를 완료했어요/)).toBeTruthy()
  expect(screen.getByText('투표를 종료해 주세요!')).toBeTruthy()
  fireEvent.click(button('투표 종료하기'))
  fireEvent.click(button('지금 종료하기'))
  await waitFor(() => expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/result/m/confirm'))
  expect(api.close).toHaveBeenCalledWith('r', 'm')
})

// 메모리 라우터에서 장소 확정 이벤트를 보내 SpaceVotingConfirmationPageView의 안내 문구와 모임홈 링크까지 확인한다.
test('장소 확정 이벤트를 받은 멤버의 대기방이 확정 안내 화면으로 전환된다', async () => {
  api.isHost = false
  function WaitingRoom() {
    api.navigation.mockImplementationOnce(useNavigate())
    return <VotingCompleteWating />
  }
  render(
    <MemoryRouter initialEntries={['/space/voting/r/result/m/wating']}>
      <Routes>
        <Route path="/space/voting/:roomId/result/:meetingId/wating" element={<WaitingRoom />} />
        <Route path="/space/voting/:roomId/result/:meetingId/complete" element={<SpaceVotingConfirmationPageView />} />
      </Routes>
    </MemoryRouter>,
  )
  update('place_confirmed')
  expect(await screen.findByText('약속 장소가 정해졌어요!')).toBeTruthy()
  expect(screen.getByRole('link', { name: '약속 장소 확인하기' }).getAttribute('href')).toBe('/space/room/r/m')
  expect(socket.disconnect).toHaveBeenCalledOnce()
})

test.each([
  { members: 2, completed: 2, isHost: true },
  { members: 4, completed: 4, isHost: true },
  { members: 8, completed: 8, isHost: true },
  { members: 4, completed: 2, isHost: false },
])('마감 시 직접 시작하지 않고 소켓으로 입장한다 ($members명 중 $completed명 입력, 모임장 $isHost)', async ({ members, completed, isHost }) => {
  vi.useFakeTimers()
  api.isHost = isHost
  api.members = members
  api.collection = {
    meetingId: 'm', meetingStatus: 'COLLECTING', completedMembers: completed, expectedMembers: members,
    votingAutoStartAt: new Date(Date.now() + 2000).toISOString(),
  }
  render(<VotingWating />)
  await act(() => vi.advanceTimersByTimeAsync(3000))
  expect(api.start).not.toHaveBeenCalled()
  expect(api.navigation).not.toHaveBeenCalled()
  update('voting_started')
  expect(api.navigation).toHaveBeenCalledExactlyOnceWith('/space/voting/r/entrance/m')
})

test.each([3, 4, 5, 6, 7, 8])('%i명 중 과반수가 투표하고 서버가 허용하면 전원 투표 전에 종료할 수 있다', async members => {
  api.members = members
  api.tally = { submittedBallotCount: Math.floor(members / 2) + 1, canCloseVoting: true, allMembersVoted: false }
  render(<VotingCompleteWating />)
  expect(screen.getByText('다른 멤버를 더 기다려도 돼요')).toBeTruthy()
  expect((await screen.findByRole<HTMLButtonElement>('button', { name: '투표 종료하기' })).disabled).toBe(false)
  fireEvent.click(button('투표 종료하기'))
  expect(api.close).not.toHaveBeenCalled()
  fireEvent.click(button('지금 종료하기'))
  await waitFor(() => expect(api.navigation).toHaveBeenCalledWith('/space/voting/r/result/m/confirm'))
  expect(api.close).toHaveBeenCalledExactlyOnceWith('r', 'm')
})

test('모임원은 후보 응답의 마감 시간을 보고 전원 투표 후 장소 확정 안내를 받는다', () => {
  api.isHost = false
  api.tally = { votingEndsAt: new Date(Date.now() + 7200000).toISOString(), allMembersVoted: false }
  const view = render(<VotingCompleteWating />)
  expect(screen.getByText(/투표 마감까지 02시간 00분/)).toBeTruthy()
  expect(screen.getByText(/투표를 진행하고 있어요/)).toBeTruthy()
  update('ballot_updated')
  expect(api.refetch).toHaveBeenCalledOnce()
  expect(screen.getByText("공유하기")).toBeTruthy()
  api.tally.allMembersVoted = true
  view.rerender(<VotingCompleteWating />)
  expect(screen.getByText(/모두 투표를 완료했어요/)).toBeTruthy()
  expect(screen.getByText('리더가 장소를 확정하면 결과를 확인할 수 있어요!')).toBeTruthy()
  expect(screen.getByText(/투표 종료까지 02시간 00분/)).toBeTruthy()
  expect(screen.queryByText("공유하기")).toBeNull()
  expect(screen.queryByText(/다른 멤버들의 투표/)).toBeNull()
})

test('최초 공유 후에도 카카오톡과 URL 복사를 선택할 수 있다', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', Object.create(navigator, { clipboard: { value: { writeText } } }))
  render(<MemoryRouter><BtnLetterShare /></MemoryRouter>)
  for (let count = 1; count <= 2; count++) {
    fireEvent.click(button('초대장 공유하기'))
    expect(button('카카오톡')).toBeTruthy()
    fireEvent.click(button('URL 복사'))
    await screen.findByRole('link', { name: '다음' })
    await waitFor(() => expect(screen.queryByText('URL 복사')).toBeNull())
    expect(writeText).toHaveBeenCalledTimes(count)
    expect(writeText).toHaveBeenCalledWith(window.location.origin + '/space/invitation/r')
  }
})

test('주변 추천 장소에는 시안의 카테고리 문구가 표시된다', () => {
  render(<CardTitle sourceType="AI" aiCategory="NEARBY" proposerNicknames={[]} />)
  expect(screen.getByText('지금 제일 HOT한')).toBeTruthy()
})

test('재연결 시 다시 구독하고 다른 회차 이벤트를 무시한 뒤 마감 상태를 복구한다', () => {
  const view = render(<VotingCompleteWating />)
  receive('connect')
  receive('connect')
  expect(socket.emit).toHaveBeenCalledTimes(2)
  expect(api.refetch).toHaveBeenCalledTimes(2)
  receive('meeting:collecting:updated', { spaceId: 'r', meetingId: 'old', trigger: 'voting_closed' })
  expect(api.navigation).not.toHaveBeenCalled()
  api.tally = { meetingStatus: 'VOTE_CLOSED' }
  view.rerender(<VotingCompleteWating />)
  update('voting_closed')
  expect(api.navigation).toHaveBeenCalledExactlyOnceWith('/space/voting/r/result/m/confirm')
})

test('9개 후보 중 남은 선택 수를 표시하고 투표 요청 중에는 재제출을 막는다', async () => {
  const store = useVotingProgressStore.getState()
  store.SetVotingTotal(9)
  store.SelectedVoting(0, 'a')
  render(<ButtonSubmitVoting />)
  expect(screen.getByText(/2개 더 투표/)).toBeTruthy()
  act(() => store.SelectedVoting(1, 'b'))
  expect(screen.getByText(/1개 더 투표/)).toBeTruthy()
  fireEvent.click(button('이렇게 투표할게요'))
  expect(screen.getByText('2개만 투표할까요?')).toBeTruthy()
  let finish!: () => void
  api.ballot.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve }))
  const submit = button('투표하기')
  fireEvent.click(submit)
  expect(submit.disabled).toBe(true)
  fireEvent.click(submit)
  expect(api.ballot).toHaveBeenCalledExactlyOnceWith('r', 'm', ['a', 'b'])
  await act(async () => finish())
})

test('마감 API와 소켓이 모두 성공해도 결과 페이지로 한 번만 이동한다', async () => {
  api.tally = { canCloseVoting: true }
  const closed = { meetingId: 'm', meetingStatus: 'VOTE_CLOSED' }
  api.close.mockResolvedValueOnce(closed)
  render(<VotingCompleteWating />)
  fireEvent.click(await screen.findByRole('button', { name: '투표 종료하기' }))
  fireEvent.click(button('지금 종료하기'))
  update('voting_closed')
  await waitFor(() => expect(api.applyVotingClose).toHaveBeenCalledWith(closed))
  expect(api.navigation).toHaveBeenCalledExactlyOnceWith('/space/voting/r/result/m/confirm')
})

test("미투표자의 화면에서 마감되면 진행 화면을 대기 화면으로 교체한다", () => {
  api.isHost = false
  render(<VotingProgress />)
  expect(screen.queryByText(/1 \/ 0/)).toBeNull()
  update("voting_closed")
  expect(api.navigation).toHaveBeenCalledExactlyOnceWith("/space/voting/r/result/m/wating", { replace: true })
})

test("미투표자가 확정 후 새로고침해도 장소 확인 화면으로 이동한다", () => {
  api.isHost = false
  api.tally = { meetingStatus: "CONFIRMED" }
  render(<VotingProgress />)
  update("place_confirmed")
  expect(api.navigation).toHaveBeenCalledExactlyOnceWith("/space/voting/r/result/m/complete", { replace: true })
})

test("미투표자에게 종료 후 남은 시간이나 전원 투표 문구를 표시하지 않는다", () => {
  api.isHost = false
  api.tally = { meetingStatus: "VOTE_CLOSED", votingEndsAt: "2030-05-10T09:30:00Z" }
  render(<VotingCompleteWating />)
  expect(screen.getByText(/투표가 종료됐어요/)).toBeTruthy()
  expect(screen.queryByText(/시간 .*분/)).toBeNull()
  update("place_confirmed")
  expect(api.navigation).toHaveBeenCalledWith("/space/voting/r/result/m/complete")
})

test("투표 통신 실패 시 선택을 유지하고 재시도 안내를 표시한다", async () => {
  const store = useVotingProgressStore.getState()
  store.SetVotingTotal(3)
  store.SelectedVoting(0, "station")
  api.ballot.mockRejectedValueOnce(new TypeError("Failed to fetch"))
  render(<><SubmitErrorToast/><ButtonSubmitVoting/></>)
  fireEvent.click(button("이렇게 투표할게요"))
  fireEvent.click(button("투표하기"))
  expect((await screen.findByRole("alert")).textContent).toContain("다시 시도")
  expect(useVotingProgressStore.getState().currentVoting.get(0)).toBe("station")
  expect(button("투표하기").disabled).toBe(false)
  expect(api.navigation).not.toHaveBeenCalled()
})

test("오프라인에서는 카카오톡으로 이동하지 않고 URL 복사를 안내한다", async () => {
  const sendDefault = vi.fn()
  vi.stubGlobal("Kakao", { isInitialized: () => true, Share: { sendDefault } })
  const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false)
  try {
    const { successCallback } = sharePopup()
    await waitFor(() => expect(button("카카오톡").disabled).toBe(false))
    fireEvent.click(button("카카오톡"))
    expect(sendDefault).not.toHaveBeenCalled()
    expect(screen.getByRole("alert").textContent).toContain("URL 복사")
    expect(screen.getByDisplayValue(location.origin + "/space/invitation/r")).toBeTruthy()
    expect(successCallback).not.toHaveBeenCalled()
  } finally {
    online.mockRestore()
  }
})
