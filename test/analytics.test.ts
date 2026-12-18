import { expect, it, vi } from 'vitest'
import { initAnalytics } from '@/app/analytics'

it('아이콘 클릭은 버튼 이름만 한 번 기록하고 비활성 버튼과 미지정 요소는 제외한다', () => {
    vi.stubEnv('PROD', true)
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST123456')
    const append = vi.spyOn(document.head, 'append').mockImplementation(() => {})
    const listener = vi.spyOn(document, 'addEventListener')
    try {
        initAnalytics()
        initAnalytics()
        expect(append).toHaveBeenCalledTimes(1)
        expect(append.mock.calls[0][0]).toMatchObject({
            type: 'text/partytown',
            src: 'https://www.googletagmanager.com/gtag/js?id=G-TEST123456',
        })
        document.body.innerHTML = `
            <button data-ga-button="프로필 선택"><svg><path /></svg>사용자 닉네임</button>
            <button disabled data-ga-button="투표 제출하기"><span></span></button>
            <button>미지정</button>`
        for (const target of document.querySelectorAll('path, span, button:last-child')) {
            target.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        }
        expect(window.dataLayer?.map(args => Array.from(args as IArguments))).toEqual([
            ['js', expect.any(Date)],
            ['config', 'G-TEST123456'],
            ['event', '버튼_클릭', { button_name: '프로필 선택' }],
        ])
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
