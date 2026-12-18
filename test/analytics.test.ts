import { expect, it, vi } from 'vitest'
import { initAnalytics } from '@/app/analytics'

it('아이콘 클릭은 버튼 이름만 한 번 기록하고 비활성 버튼과 미지정 요소는 제외한다', () => {
    vi.stubEnv('PROD', true)
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST123456')
    const append = vi.spyOn(document.head, 'appendChild').mockImplementation(node => node)
    const listener = vi.spyOn(document, 'addEventListener')
    try {
        initAnalytics()
        initAnalytics()
        expect(append).toHaveBeenCalledTimes(1)
        const send = vi.fn()
        window.gtag = send
        document.body.innerHTML = `
            <button data-ga-button="프로필 선택"><svg><path /></svg>사용자 닉네임</button>
            <button disabled data-ga-button="투표 제출하기"><span></span></button>
            <button>미지정</button>`
        for (const target of document.querySelectorAll('path, span, button:last-child')) {
            target.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        }
        expect(send).toHaveBeenCalledExactlyOnceWith('event', '버튼_클릭', { button_name: '프로필 선택' })
    } finally {
        for (const [type, handler, options] of listener.mock.calls) {
            if (type === 'click') document.removeEventListener(type, handler, options)
        }
        vi.restoreAllMocks()
        vi.unstubAllEnvs()
        delete window.gtag
        delete window.dataLayer
    }
})
