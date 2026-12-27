import { afterEach, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from '@/app'

afterEach(() => { vi.restoreAllMocks() })

const nickname = vi.hoisted(() => vi.fn(async () => '하늘'))
vi.mock('@/entities/nicknames/api/api.random.nickname', () => ({ API_GET_RANDOM_NICKNAME: nickname }))

test('홈에서 새 약속 만들기로 이동할 때 모임 데이터와 폼을 불러온다', async () => {
  document.getElementById('portal-root')?.remove()
  window.history.replaceState(null, '', '/')
  render(<App />)
  expect(nickname).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('link', { name: '새 약속 만들기' }))
  await screen.findByPlaceholderText(/닉네임을 입력해주세요/, {}, { timeout: 3000 })
  expect(nickname).toHaveBeenCalledOnce()
  expect(document.getElementById('portal-root')).toBeTruthy()
  expect(document.querySelector('script[src*="kakao"]')).toBeNull()
})

test('이전 방문 기록이 없으면 에러 페이지에서 다시 시도할 때 홈으로 이동한다', () => {
  vi.spyOn(window.history, 'length', 'get').mockReturnValue(1)
  window.history.replaceState(null, '', '/error/room')
  render(<App />)
  expect(screen.getByText('앗, 문제가 생겼어요')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: '다시 시도' }))
  expect(window.location.pathname).toBe('/')
})

test('이전 방문 기록이 있으면 에러 페이지에서 다시 시도할 때 뒤로 이동한다', () => {
  window.history.replaceState(null, '', '/')
  window.history.pushState(null, '', '/error/room')
  const go = vi.spyOn(window.history, 'go').mockImplementation(() => {})
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: '다시 시도' }))
  expect(go).toHaveBeenCalledWith(-1)
})
