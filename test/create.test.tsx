import { test, expect, vi } from 'vitest'
import { act, render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderForm, button } from './form'
import { ImputMemberCount } from '@/features/space-form/Input.memberCount'
import { BtnLoopSubmitSpaceInfo } from '@/features/space-form/Button.LoopSubmitSpaceInfo'

import { useSpaceFormPaginationStore } from '@/shared/store/useSpaceFormPaginationStore'
import { FormCreateSpace } from '@/features/space-form/Form.CreateSpace'

vi.mock('@/entities/nicknames/hooks/useRandomNicknameHook', () => ({ useRandomNicknameHook: () => ({ nickname: '' }) }))

const api = vi.hoisted(() => ({
  create: vi.fn().mockResolvedValue({ spaceId: 'room' }),
  loop: vi.fn().mockResolvedValue({ spaceId: 'room' }),
  upload: vi.fn<(data: FormData) => Promise<string>>().mockResolvedValue('/profile.png'),
  navigation: vi.fn(), refetch: vi.fn(),
}))
vi.mock('@/entities/space/api/api.post.create.space', () => ({ API_POST_SPACE_CREATE: api.create }))
vi.mock('@/entities/space/api/api.post.create.space.meeting', () => ({ API_POST_CREATE_SPACE_MEETING: api.loop }))
vi.mock('@/entities/upload/api/api.profile.img', () => ({ API_POST_PROFILE_IMG: api.upload }))
vi.mock('@/shared/hooks/useNavigateHook', () => ({ useNavigateHook: () => ({ navigation: api.navigation, pathname: '/space/create' }) }))
vi.mock('@/entities/space/hooks/useSpaceInqueryHook', () => ({ useSpaceInqueryHook: () => ({ RefetchSpaceImnquery: api.refetch }) }))
vi.mock('react-router-dom', () => ({ useParams: () => ({ roomId: 'room' }) }))

test('최초 스페이스 생성 시 하단 버튼으로 닉네임을 변경할 수 있다', async () => {
  const user = userEvent.setup()
  render(<FormCreateSpace />)
  await user.click(button('닉네임 변경하기'))
  const input = await screen.findByPlaceholderText(/나만의 닉네임/)
  await user.clear(input)
  await user.type(input, '바다')
  await user.click(button('이걸로 할래요'))
  fireEvent.transitionEnd(input)
  expect(screen.queryByPlaceholderText(/나만의 닉네임/)).toBeNull()
  expect(screen.getByPlaceholderText<HTMLInputElement>(/닉네임을 입력해주세요/).value).toBe('바다')
})

// 닉네임 입력창을 눌러 레이어를 열고, PIN을 세 자리에서 네 자리로 채웠다가 지울 때 다음 버튼 상태를 확인한다.
test('닉네임 레이어와 네 자리 PIN에 따라 다음 버튼이 활성화된다', async () => {
  const user = userEvent.setup()
  render(<FormCreateSpace />)
  expect(button('다음').disabled).toBe(true)
  await user.click(screen.getByPlaceholderText<HTMLInputElement>(/닉네임을 입력해주세요/))
  expect((await screen.findByRole<HTMLButtonElement>('button', { name: '이걸로 할래요' })).disabled).toBe(true)
  await user.type(screen.getByPlaceholderText(/나만의 닉네임/), '하늘')
  await user.click(button('이걸로 할래요'))
  expect(screen.getByPlaceholderText<HTMLInputElement>(/닉네임을 입력해주세요/).value).toBe('하늘')
  const pin = screen.getByPlaceholderText<HTMLInputElement>(/숫자 4자리/)
  const toggle = screen.getByRole('button', { name: '비밀번호 표시' })
  expect(pin.type).toBe('text')
  expect(toggle.getAttribute('aria-pressed')).toBe('true')
  await user.click(toggle)
  expect(pin.type).toBe('password')
  expect(toggle.getAttribute('aria-pressed')).toBe('false')
  await user.type(pin, '123')
  expect(button('다음').disabled).toBe(true)
  await user.type(pin, '4')
  expect(button('다음').disabled).toBe(false)
  await user.clear(pin)
  expect(button('다음').disabled).toBe(true)
})

// 최대·최소 인원에 도달한 뒤에도 버튼을 더 눌러 실제 폼 값이 8명과 2명에서 멈추는지 확인한다.
test('인원을 반복해 더하고 빼도 2~8명을 벗어나지 않는다', () => {
  const form = renderForm(<ImputMemberCount />, { spaceExpectMembers: 2 })
  const [minus, plus] = screen.getAllByRole('button')
  for (let i = 0; i < 8; i++) fireEvent.click(plus)
  expect(form.getValues('spaceExpectMembers')).toBe(8)
  for (let i = 0; i < 8; i++) fireEvent.click(minus)
  expect(form.getValues('spaceExpectMembers')).toBe(2)
})

const scheduledAt = '2030-05-10T09:30:00.000Z'
const values = { myNickname: '하늘', myPassword: '1234', spaceName: '저녁', spaceExpectMembers: 3 }
const confirm = (name: string) => fireEvent.click(within(document.getElementById('portal-root')!).getByRole('button', { name }))

// 이미지 미리보기부터 생성 완료까지 진행하며 업로드된 사진 URL과 달력에서 고른 시각이 생성 요청에 포함되는지 확인한다.
test('프로필 이미지와 달력에서 선택한 일정을 전송하고 초대장으로 이동한다', async () => {
  vi.setSystemTime(new Date('2030-05-01T00:00:00Z'))
  vi.stubGlobal('URL', class extends URL { static createObjectURL() { return 'blob:preview' } })
  render(<FormCreateSpace />)
  fireEvent.click(screen.getByPlaceholderText<HTMLInputElement>(/닉네임을 입력해주세요/))
  fireEvent.input(await screen.findByPlaceholderText(/나만의 닉네임/), { target: { value: '하늘' } })
  fireEvent.click(button('이걸로 할래요'))
  fireEvent.input(screen.getByPlaceholderText(/숫자 4자리/), { target: { value: '1234' } })
  const file = new File(['photo'], 'sky.png', { type: 'image/png' })
  await userEvent.upload(document.querySelector<HTMLInputElement>('input[type=file]')!, file)
  expect(screen.getByAltText<HTMLImageElement>('sky.png').src).toBe('blob:preview')
  expect(screen.queryByPlaceholderText(/약속 이름을/)).toBeNull()
  fireEvent.click(button('다음'))
  fireEvent.input(await screen.findByPlaceholderText(/약속 이름을/), { target: { value: '저녁' } })
  act(() => useSpaceFormPaginationStore.getState().SetCurrentIdx(0))
  fireEvent.click(button('다음'))
  expect(screen.getByPlaceholderText<HTMLInputElement>(/약속 이름을/).value).toBe('저녁')
  fireEvent.click(screen.getByText('2명').nextElementSibling!)
  expect(button('약속 만들기').disabled).toBe(true)
  fireEvent.click(screen.getByPlaceholderText(/약속 일정을/))
  fireEvent.click(await screen.findByText('10', {}, { timeout: 4000 }))
  fireEvent.click(await screen.findByText('18:30'))
  fireEvent.click(button('약속 만들기'))
  confirm('약속 만들기')
  await waitFor(() => expect(api.navigation).toHaveBeenCalledWith('/space/create/room/complete'))
  expect(api.upload.mock.calls[0][0].get('file')).toBe(file)
  expect(api.create).toHaveBeenCalledWith({
    spaceName: '저녁', scheduledAt, expectedMembers: 3,
    host: { nickname: '하늘', pin: '1234', photoUrl: '/profile.png' },
  })
})

// 기존 모임 ID로 약속을 추가한 뒤 모임 정보를 다시 조회하고 재모임 초대장 경로로 이동하는지 확인한다.
test('기존 모임에서 새 약속을 만들면 모임 정보를 갱신한다', async () => {
  renderForm(<BtnLoopSubmitSpaceInfo />, { ...values, spacePromiseSchedule: scheduledAt })
  fireEvent.click(button('모임 만들기'))
  confirm('모임 만들기')
  await waitFor(() => expect(api.navigation).toHaveBeenCalledWith('/space/create/room/complete?isLoop=true'))
  expect(api.loop).toHaveBeenCalledWith('room', { meetingName: '저녁', scheduledAt, expectedMembers: 3 })
  expect(api.refetch).toHaveBeenCalledOnce()
})

test("오늘은 지난 시간을 막고 내일은 자정부터 선택할 수 있다", async () => {
  vi.setSystemTime(new Date(2030, 4, 10, 14, 12))
  const { InputPromiseSchedule } = await import("@/features/space-form/Input.PromiseSchedule")
  const form = renderForm(<InputPromiseSchedule />, { spacePromiseSchedule: "" })
  fireEvent.click(screen.getByPlaceholderText(/약속 일정을/))
  fireEvent.click(await screen.findByText("10"))
  expect(new Date(form.getValues("spacePromiseSchedule"))).toEqual(new Date(2030, 4, 10, 14, 30))
  const past = await screen.findByText("14:00")
  expect(past.className).toContain("--disabled")
  expect(screen.getByText("14:30").className).not.toContain("--disabled")
  fireEvent.click(past)
  expect(new Date(form.getValues("spacePromiseSchedule"))).toEqual(new Date(2030, 4, 10, 14, 30))
  fireEvent.click(screen.getByText("11"))
  const midnight = screen.getByText("00:00")
  expect(midnight.className).not.toContain("--disabled")
  fireEvent.click(midnight)
  expect(new Date(form.getValues("spacePromiseSchedule"))).toEqual(new Date(2030, 4, 11))
})

test("확인창을 열어 둔 동안 약속 시간이 지나면 생성 요청을 차단한다", () => {
  vi.setSystemTime(new Date(Date.parse(scheduledAt) - 1000))
  const form = renderForm(<BtnLoopSubmitSpaceInfo />, { ...values, spacePromiseSchedule: scheduledAt })
  fireEvent.click(button("모임 만들기"))
  vi.setSystemTime(new Date(Date.parse(scheduledAt) + 1000))
  confirm("모임 만들기")
  expect(api.loop).not.toHaveBeenCalled()
  expect(form.getFieldState("spacePromiseSchedule").error?.message).toContain("현재 시각")
})

test("23시 30분이 지나면 오늘은 비활성화하고 내일 자정을 허용한다", async () => {
  vi.setSystemTime(new Date(2030, 4, 10, 23, 31))
  const { InputPromiseSchedule } = await import("@/features/space-form/Input.PromiseSchedule")
  const form = renderForm(<InputPromiseSchedule />, { spacePromiseSchedule: "" })
  fireEvent.click(screen.getByPlaceholderText(/약속 일정을/))
  expect((await screen.findByText("10")).className).toContain("--disabled")
  fireEvent.click(screen.getByText("11"))
  fireEvent.click(await screen.findByText("00:00"))
  expect(new Date(form.getValues("spacePromiseSchedule"))).toEqual(new Date(2030, 4, 11))
})
