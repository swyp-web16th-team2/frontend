import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// 레이어와 스낵바가 렌더링될 포털을 만들고 jsdom에서 제공하지 않는 관찰자 API를 대체한다.
beforeEach(() => {
  for (const id of ['portal-root', 'portal-snackbar', 'replace-search-portal', 'recommad-replace-collection-detail']) {
    const node = document.createElement('div')
    node.id = id
    document.body.append(node)
  }
  for (const key of ['ResizeObserver', 'IntersectionObserver']) vi.stubGlobal(key, class {
    observe() {}
    unobserve() {}
    disconnect() {}
  })
})

// 이전 테스트의 화면, 방문 기록, 가상 시계가 다음 테스트에 영향을 주지 않도록 초기화한다.
afterEach(() => {
  cleanup()
  document.body.replaceChildren()
  localStorage.clear()
  vi.useRealTimers()
})
