import { expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from '@/app'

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

test('에러 페이지에서 홈으로 이동할 수 있다', () => {
  window.history.replaceState(null, '', '/error/room')
  render(<App />)
  expect(screen.getByText('앗, 문제가 생겼어요')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: '홈으로' }))
  expect(window.location.pathname).toBe('/')
})
