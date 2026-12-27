import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { LoadingView } from '@/shared/ui/LoadingView'

test('이미지와 안내 문구를 생략하면 스피너와 기본 문구를 표시한다', () => {
  const { container } = render(<LoadingView title="로딩 중" />)

  expect(container.querySelector('svg')).not.toBeNull()
  expect(screen.queryByRole('img')).toBeNull()
  expect(screen.getByText('잠시만 기다려 주세요')).toBeTruthy()
})

test('이미지를 지정하면 스피너 대신 캐릭터를 표시하고 안내 문구의 줄바꿈을 유지한다', () => {
  const contents = '취향에 딱 맞는 장소를 찾을 때 까지\n잠시만 기다려주세요!'
  const { container } = render(<LoadingView title="추천 장소를 찾고 있어요" img="/character.png" contents={contents} />)

  expect(screen.getByRole('img').getAttribute('src')).toBe('/character.png')
  expect(container.querySelector('svg')).toBeNull()
  expect(screen.getByText(/취향에 딱 맞는/).textContent).toBe(contents)
})
