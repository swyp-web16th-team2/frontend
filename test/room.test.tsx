import { SubmitErrorToast } from "@/shared/ui/SubmitErrorToast"
import { meetingDDay } from "@/entities/space/mutation/usePatchSpaceMutation"
import SpaceRoomPageView from '@/pages/Room/SpaceRoomPageView'
import { API_GET_SPACE_HOME } from '@/entities/space/api/api.get.space.home'
import { API_GET_MY_PROFILE } from "@/entities/profile/api/api.get.my.profile"
import { beforeEach, expect, test, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { button } from './form'
import { SectionSpaceInfo } from '@/widgets/Room/Section.SpaceInfo'
import { HeaderSpaceRoom } from '@/widgets/Room/Header.SpaceRoom'
import SpaceRoomHistoryPageView from '@/pages/Room/SpaceRoomHistoryPageView'
import { API_PATCH_MY_PROFILE } from '@/entities/profile/api/api.patch.my.profile'
import { API_PATCH_SPACE } from '@/entities/space/api/api.patch.space'
import { API_POST_SPACE_MEETING_CLOSE } from '@/entities/space/api/api.post.space.meeting.close'
import { API_GET_SPACE_HISTORY } from '@/entities/space/api/api.get.space.history'

vi.mock('@/entities/profile/api/api.patch.my.profile', () => ({ API_PATCH_MY_PROFILE: vi.fn() }))
vi.mock('@/entities/space/api/api.patch.space', () => ({ API_PATCH_SPACE: vi.fn() }))
vi.mock('@/entities/space/api/api.post.space.meeting.close', () => ({ API_POST_SPACE_MEETING_CLOSE: vi.fn() }))
vi.mock('@/entities/space/api/api.get.space.history', () => ({ API_GET_SPACE_HISTORY: vi.fn() }))

vi.mock('@/entities/profile/api/api.get.my.profile', () => ({ API_GET_MY_PROFILE: vi.fn() }))

vi.mock('@/entities/space/api/api.get.space.home', () => ({ API_GET_SPACE_HOME: vi.fn() }))
vi.mock('@/entities/places/hooks/useSearchPlaceAroundHook', () => ({ useSearchPlaceAroundHook: () => ({}) }))

const key = [import.meta.env.VITE_SPACE_QUERY_KEY, 'r', 'm']
const profileKey = [import.meta.env.VITE_PROFILE_QUERY_KEY, 'r']
const scheduledAt = '2030-05-10T09:30:00.000Z'
const endedAt = '2030-05-10T12:00:00.000Z'
const meeting = { meetingId: 'm', name: '저녁', scheduledAt, endedAt, participantCount: 3,
  expectedMembers: 3, confirmedPlace: { name: '서울역', address: '서울', latitude: 37.55, longitude: 126.97 },
}
let client: QueryClient

function profileFixture(isHost: boolean): ITEM.PROFILE {
  const createdAt = '2030-05-01T00:00:00Z'
  return {
    space: { id: 'r', name: '친구들' },
    profile: { id: 'p', spaceId: 'r', joinedAt: createdAt, nickname: '하늘', photoUrl: '/sky.png', isHost },
    meeting: {
      id: 'm', name: '저녁', scheduledAt, createdAt, sharedAt: createdAt, status: 'CONFIRMED',
      expectedMembers: 3, currentMembers: 3, isFull: false, isVotingCompleted: true,
      votingAutoStartAt: null, votingStartedAt: null, votingEndsAt: null, votingEndedAt: null,
      confirmedAt: createdAt, myVoteCompleted: true,
      myInput: { placeProposalCompleted: true, startingPointCompleted: true, tasteCompleted: true },
    },
  }
}

beforeEach(() => {
  vi.setSystemTime(new Date('2030-05-01T00:00:00Z'))
  client = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity, retry: false } } })
})

function room(children: React.ReactNode, overrides: Partial<Pick<ITEM.HOME, "isHost" | "canEnd" | "status">> = {}, profileHost = !!overrides.isHost) {
  const home = { meetingId: 'm', spaceId: 'r', meetingName: '저녁', scheduledAt, dDay: 9, ...overrides }
  client.setQueryData([...key, 'home'], home)
  client.setQueryData(profileKey, profileFixture(profileHost))
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={['/space/room/r/m']}>
        <SubmitErrorToast/>
        <Routes><Route path="/space/room/:roomId/:meetingId" element={children} /></Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

// 같은 약속의 방문 기록을 유지한 채 날짜를 바꿔 첫 방문 안내, 남은 일수, 당일 인사, 다음 날 인사를 차례로 확인한다.
test('첫 방문, 재방문, 당일, 다음날의 멤버 안내 문구', () => {
  const visit = (date: string, text: RegExp) => {
    vi.setSystemTime(new Date(date))
    const view = room(<SectionSpaceInfo />)
    expect(screen.getByText(text)).toBeTruthy()
    view.unmount()
  }
  visit('2030-05-01T00:00:00Z', /약속 장소는 바로 여기에요/)
  visit('2030-05-01T00:00:00Z', /약속까지 9일 남았어요/)
  visit('2030-05-09T15:00:00Z', /즐거운 시간 보내세요/)
  visit('2030-05-10T15:00:00Z', /즐거운 시간 보내셨나요/)
})

// 일반 멤버가 프로필을 누르면 모임장 메뉴 없이 닉네임 변경 레이어가 열리고 저장한 이름이 헤더 이미지 설명에 반영돼야 한다.
test('멤버 프로필 클릭 후 닉네임을 바꾸면 헤더에 반영된다', async () => {
  room(<HeaderSpaceRoom />)
  expect(screen.getByRole('button', { name: '초대장 공유 열기' })).toBeTruthy()
  vi.mocked(API_PATCH_MY_PROFILE).mockImplementation(async ({ nickname, photoUrl }) => {
    const me = profileFixture(false)
    return { ...me, profile: { ...me.profile, nickname, photoUrl: photoUrl ?? '' } }
  })
  fireEvent.click(screen.getByAltText('하늘 프로필 이미지'))
  expect(screen.queryByText('모임장 전용 메뉴')).toBeNull()
  expect((await screen.findByRole<HTMLButtonElement>('button', { name: '이걸로 할래요' })).disabled).toBe(true)
  fireEvent.input(screen.getByPlaceholderText(/나만의 닉네임/), { target: { value: '바다' } })
  fireEvent.click(button('이걸로 할래요'))
  expect(await screen.findByAltText('바다 프로필 이미지')).toBeTruthy()
  expect(API_PATCH_MY_PROFILE).toHaveBeenCalledWith({ nickname: '바다', photoUrl: '/sky.png' })
})

async function editMeeting(field: '이름' | '날짜') {
  if (field === '날짜') localStorage.setItem('space-room:visited:m', 'true')
  room(<><HeaderSpaceRoom /><SectionSpaceInfo /></>, { isHost: true })
  vi.mocked(API_PATCH_SPACE).mockImplementation(async (_, data) => ({
    spaceId: 'r', spaceName: data.spaceName, meeting: { ...profileFixture(true).meeting, name: data.meetingName, scheduledAt: data.scheduledAt },
  }))
  fireEvent.click(screen.getByAltText('하늘 프로필 이미지'))
  expect(await screen.findByText('모임장 전용 메뉴')).toBeTruthy()
  expect(screen.getByText('새 약속 만들기').getAttribute('href')).toBe('/space/room/r/m/create')
  fireEvent.click(button('약속 ' + field + ' 변경'))
  expect((await screen.findByRole<HTMLButtonElement>('button', { name: '이걸로 할래요' })).disabled).toBe(true)
  if (field === '이름') {
    fireEvent.input(screen.getByPlaceholderText(/약속 이름을/), { target: { value: '점심' } })
  } else {
    fireEvent.click(screen.getByPlaceholderText(/약속 일정을/))
    fireEvent.click(await screen.findByText('12', {}, { timeout: 4000 }))
    fireEvent.click(await screen.findByText('12:30'))
  }
  fireEvent.click(button('이걸로 할래요'))
  const name = field === '이름' ? '점심' : '저녁'
  const date = field === '날짜' ? '2030-05-12T03:30:00.000Z' : scheduledAt
  await waitFor(() => expect(client.getQueryData<ITEM.PROFILE>(profileKey)?.meeting).toMatchObject({ name, scheduledAt: date }))
  await screen.findByText(field === '이름' ? /이번 점심/ : /5월 12일 .*오후 12시/)
  if (field === '날짜') {
    expect(screen.getByText(/약속까지 11일 남았어요/)).toBeTruthy()
    expect(client.getQueryData<ITEM.HOME>([...key, 'home'])?.dDay).toBe(11)
  }
  expect(API_PATCH_SPACE).toHaveBeenCalledWith('r', { spaceName: '친구들', meetingName: name, scheduledAt: date })
}

// 이름과 날짜를 각각 수정해 요청에 다른 필드가 유지되고 프로필 캐시와 홈 화면에 변경값이 반영되는지 확인한다.
test.each(['이름', '날짜'] as const)('모임장 설정에서 약속 %s 변경 후 프로필 정보를 갱신한다', editMeeting)

test.each([false, true])('모임원은 canEnd가 true여도 종료할 수 없다 (홈 isHost %s)', isHost => {
  room(<SectionSpaceInfo />, { isHost, canEnd: true }, false)
  expect(screen.queryByText('오늘의 약속 종료')).toBeNull()
  expect(screen.queryByText(/약속을 종료해 주세요/)).toBeNull()
})

test('종료 확인 직전에 세션이 모임원으로 바뀌면 종료 요청을 보내지 않는다', async () => {
  vi.mocked(API_GET_MY_PROFILE).mockResolvedValueOnce(profileFixture(false))
  room(<SectionSpaceInfo />, { isHost: true, canEnd: true })
  fireEvent.click(button('오늘의 약속 종료'))
  fireEvent.click(button('약속 종료하기'))
  expect((await screen.findByRole('alert')).textContent).toBe('현재 약속의 모임장만 종료할 수 있어요.')
  expect(API_POST_SPACE_MEETING_CLOSE).not.toHaveBeenCalled()
  await waitFor(() => expect(screen.queryByText('오늘의 약속 종료')).toBeNull())
})

// 약속 종료 후 홈에서 종료 버튼이 사라지고 히스토리를 다시 조회해 다음 날 공개 안내가 표시되는지 확인한다.
test('모임장이 약속을 종료하면 홈 상태와 히스토리를 갱신한다', async () => {
  vi.setSystemTime(new Date(endedAt))
  vi.mocked(API_GET_SPACE_HISTORY).mockResolvedValueOnce({ spaceId: 'r', items: [] }).mockResolvedValueOnce({ spaceId: 'r', items: [meeting] })
  vi.mocked(API_GET_MY_PROFILE).mockResolvedValueOnce(profileFixture(true))
  vi.mocked(API_POST_SPACE_MEETING_CLOSE).mockResolvedValue({ meetingId: 'm', status: 'ENDED', endedAt })
  room(<><SectionSpaceInfo /><SpaceRoomHistoryPageView /></>, { isHost: true, canEnd: true })
  await screen.findByText('아직 종료된 약속이 없어요')
  expect(screen.getByText(/약속을 종료해 주세요/)).toBeTruthy()
  fireEvent.click(button('오늘의 약속 종료'))
  fireEvent.click(button('약속 종료하기'))
  await screen.findByText('내일부터 약속을 확인할 수 있어요')
  expect(API_POST_SPACE_MEETING_CLOSE).toHaveBeenCalledWith('r', 'm')
  expect(API_GET_SPACE_HISTORY).toHaveBeenCalledTimes(2)
  expect(screen.queryByText('오늘의 약속 종료')).toBeNull()
})

// 한국 시간 23시 59분 59초부터 1초를 진행해 새로고침 없이 약속 이름과 참여 인원이 나타나는지 확인한다.
test('종료일에는 숨기고 한국 시간 다음날 자정에 히스토리 카드를 표시한다', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2030-05-10T14:59:59Z'))
  client.setQueryData([...key, 'history'], { spaceId: 'r', items: [meeting] })
  room(<SpaceRoomHistoryPageView />)
  expect(screen.queryByText('저녁')).toBeNull()
  expect(screen.getByText('내일부터 약속을 확인할 수 있어요')).toBeTruthy()
  act(() => vi.advanceTimersByTime(1000))
  expect(screen.getByText('저녁')).toBeTruthy()
  expect(screen.getByText('3명 참여')).toBeTruthy()
})

test('신규 모임원의 홈에서 장소 확정 전까지만 10초마다 상태를 확인한다', async () => {
  vi.useFakeTimers()
  const confirmed: ITEM.HOME = {
    meetingId: 'm', spaceId: 'r', spaceName: '친구들', meetingName: '저녁', memberCount: 3,
    status: 'CONFIRMED', scheduledAt, dDay: 9, isHost: false, canEnd: false, endedAt: null,
    confirmedPlace: meeting.confirmedPlace,
  }
  vi.mocked(API_GET_SPACE_HOME).mockResolvedValueOnce(confirmed)
  room(<SpaceRoomPageView />, { isHost: false, status: 'VOTE_CLOSED' })
  expect(screen.getByText(/리더가 장소를 확정하면/)).toBeTruthy()
  expect(screen.queryByText(/주변에 이런 곳/)).toBeNull()
  await act(async () => { await vi.advanceTimersByTimeAsync(10020) })
  expect(screen.getByText(/서울역 에서 만나/)).toBeTruthy()
  await act(async () => { await vi.advanceTimersByTimeAsync(20000) })
  expect(API_GET_SPACE_HOME).toHaveBeenCalledExactlyOnceWith('r')
})

test('QA-74 한국 시간 12월 19일 밤에 약속을 20일에서 21일로 미루면 1일에서 2일로 바뀐다', () => {
  const now = Date.parse('2026-12-19T23:59:59+09:00')
  expect(meetingDDay('2026-12-20T18:00:00+09:00', now)).toBe(1)
  expect(meetingDDay('2026-12-21T19:00:00+09:00', now)).toBe(2)
  expect(meetingDDay('2026-12-21T19:00:00+09:00', now + 1000)).toBe(1)
})

test('약속 이름 변경 시 공백만 입력하면 저장 버튼이 비활성화된다', async () => {
  room(<><HeaderSpaceRoom /><SectionSpaceInfo /></>, { isHost: true })
  fireEvent.click(screen.getByAltText('하늘 프로필 이미지'))
  fireEvent.click(await screen.findByRole('button', { name: '약속 이름 변경' }))
  const input = await screen.findByPlaceholderText(/약속 이름을/)
  fireEvent.input(input, { target: { value: '   ' } })
  expect((screen.getByRole('button', { name: '이걸로 할래요' }) as HTMLButtonElement).disabled).toBe(true)
})

test('종료된 약속의 멤버 화면은 홈 응답의 약속명을 표시한다', () => {
  room(<SpaceRoomPageView />, { status: 'ENDED', isHost: false })
  expect(screen.getByText(/저녁 약속은 즐거우셨나요/)).toBeTruthy()
})
