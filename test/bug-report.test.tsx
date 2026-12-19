import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { HTTPError } from 'ky'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, expect, test, vi } from 'vitest'

import { API_POST_BUG_REPORT } from '@/entities/reportError/api/api.post.bug.report'
import { LayerInputReportError } from '@/entities/reportError/ui/Layer.InputReportError'
import { CLIENT_API } from '@/shared/api/instance'

const ROOM_ID = '550e8400-e29b-41d4-a716-446655440000'
const MEETING_ID = '660e8400-e29b-41d4-a716-446655440000'

beforeEach(() => {
  vi.restoreAllMocks()
})

function renderReportLayer(initialEntry: string, hideCallback = vi.fn()) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route
          path="/space/voting/:roomId/progress/:meetingId"
          element={<LayerInputReportError hideCallback={hideCallback} />}
        />
        <Route
          path="/space/create"
          element={<LayerInputReportError hideCallback={hideCallback} />}
        />
      </Routes>
    </MemoryRouter>,
  )
}

test('API_POST_BUG_REPORT는 POST bug-reports로 JSON 본문을 전송하고 응답을 반환한다', async () => {
  const expected = {
    id: '770e8400-e29b-41d4-a716-446655440000',
    createdAt: '2026-12-18T00:30:00.000Z',
  }
  const postSpy = vi.spyOn(CLIENT_API, 'post').mockReturnValue({
    json: vi.fn().mockResolvedValue(expected),
  } as unknown as ReturnType<typeof CLIENT_API.post>)

  const result = await API_POST_BUG_REPORT({
    content: '공유 버튼이 동작하지 않습니다',
    pagePath: `/space/voting/${ROOM_ID}/progress/${MEETING_ID}`,
    roomId: ROOM_ID,
    meetingId: MEETING_ID,
  })

  expect(postSpy).toHaveBeenCalledWith('bug-reports', {
    json: {
      content: '공유 버튼이 동작하지 않습니다',
      pagePath: `/space/voting/${ROOM_ID}/progress/${MEETING_ID}`,
      roomId: ROOM_ID,
      meetingId: MEETING_ID,
    },
  })
  expect(result).toEqual(expected)
})

test('오류 제보 제출 시 현재 경로와 UUID 파라미터를 함께 전송하고 성공 후 완료 화면을 연다', async () => {
  const postSpy = vi.spyOn(CLIENT_API, 'post').mockReturnValue({
    json: vi.fn().mockResolvedValue({
      id: '770e8400-e29b-41d4-a716-446655440000',
      createdAt: '2026-12-18T00:30:00.000Z',
    }),
  } as unknown as ReturnType<typeof CLIENT_API.post>)

  renderReportLayer(`/space/voting/${ROOM_ID}/progress/${MEETING_ID}`)

  const textarea = screen.getByPlaceholderText(/어떤 문제가 생겼는지 알려주세요/)
  await act(async () => {
    fireEvent.input(textarea, { target: { value: '투표 버튼이 눌리지 않아요' } })
  })

  const submitButton = screen.getByRole('button', { name: '제보 내용 보내기' })
  await waitFor(() => expect((submitButton as HTMLButtonElement).disabled).toBe(false))

  await act(async () => {
    fireEvent.click(submitButton)
  })

  await waitFor(() => {
    expect(postSpy).toHaveBeenCalledWith('bug-reports', {
      json: {
        content: '투표 버튼이 눌리지 않아요',
        pagePath: `/space/voting/${ROOM_ID}/progress/${MEETING_ID}`,
        roomId: ROOM_ID,
        meetingId: MEETING_ID,
      },
    })
  })

  expect(screen.getByText('오류 제보를 보냈어요!')).toBeTruthy()
  expect(screen.getByRole('button', { name: '계속해서 모잇 이용하기' })).toBeTruthy()
})

test('URL에 roomId/meetingId가 없으면 pagePath와 content만 전송한다', async () => {
  const postSpy = vi.spyOn(CLIENT_API, 'post').mockReturnValue({
    json: vi.fn().mockResolvedValue({
      id: '770e8400-e29b-41d4-a716-446655440000',
      createdAt: '2026-12-18T00:30:00.000Z',
    }),
  } as unknown as ReturnType<typeof CLIENT_API.post>)

  renderReportLayer('/space/create')

  const textarea = screen.getByPlaceholderText(/어떤 문제가 생겼는지 알려주세요/)
  await act(async () => {
    fireEvent.input(textarea, { target: { value: '모임 생성 화면 오류' } })
  })

  const submitButton = screen.getByRole('button', { name: '제보 내용 보내기' })
  await waitFor(() => expect((submitButton as HTMLButtonElement).disabled).toBe(false))

  await act(async () => {
    fireEvent.click(submitButton)
  })

  await waitFor(() => {
    expect(postSpy).toHaveBeenCalledWith('bug-reports', {
      json: {
        content: '모임 생성 화면 오류',
        pagePath: '/space/create',
      },
    })
  })
})

test('API 요청이 실패하면 오류를 알리고 완료 화면으로 전환하지 않는다', async () => {
  const httpError = Object.assign(
    new HTTPError(
      new Response(null, { status: 429 }),
      new Request('http://localhost/api/bug-reports'),
      {} as never,
    ),
    {
      data: {
        code: 'TOO_MANY_REQUESTS',
        message: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
      },
    },
  )
  vi.spyOn(CLIENT_API, 'post').mockRejectedValue(httpError)
  const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})

  renderReportLayer('/space/create')

  const textarea = screen.getByPlaceholderText(/어떤 문제가 생겼는지 알려주세요/)
  await act(async () => {
    fireEvent.input(textarea, { target: { value: '너무 많이 눌렀어요' } })
  })

  const submitButton = screen.getByRole('button', { name: '제보 내용 보내기' })
  await waitFor(() => expect((submitButton as HTMLButtonElement).disabled).toBe(false))

  await act(async () => {
    fireEvent.click(submitButton)
  })

  await waitFor(() => {
    expect(alertSpy).toHaveBeenCalledWith(
      'TOO_MANY_REQUESTS\n\n요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
    )
  })
  expect(screen.queryByRole('button', { name: '계속해서 모잇 이용하기' })).toBeNull()
})

test('오류 제보 닫기 버튼은 제출 없이 입력창을 닫는다', () => {
  const hide = vi.fn()
  renderReportLayer('/space/create', hide)
  fireEvent.click(screen.getByRole('button', { name: '오류 제보 닫기' }))
  expect(hide).toHaveBeenCalledOnce()
})
