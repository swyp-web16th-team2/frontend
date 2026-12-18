import { expect, it, vi } from 'vitest'
import { initAnalytics } from '@/app/analytics'

it('아이콘 클릭은 버튼 이름만 한 번 기록하고 비활성 버튼과 미지정 요소는 제외한다', async () => {
    vi.stubEnv('PROD', true)
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST123456')
    const append = vi.spyOn(document.head, 'append').mockImplementation(() => {})
    const listener = vi.spyOn(document, 'addEventListener')
    try {
        await initAnalytics()
        await initAnalytics()
        expect(append).toHaveBeenCalledTimes(1)
        expect(append.mock.calls[0][0]).toMatchObject({
            type: 'text/partytown',
            src: 'https://www.googletagmanager.com/gtag/js?id=G-TEST123456',
        })
        expect(window.dataLayer?.map(args => Array.from(args as IArguments))).toEqual([
            ['js', expect.any(Date)], ['config', 'G-TEST123456'],
        ])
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

it('워커 초기화 중 클릭은 GA 설정 뒤에 한 번만 전달한다', async () => {
    vi.stubEnv('PROD', true)
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST123456')
    vi.spyOn(document.head, 'append').mockImplementation(() => {})
    const listener = vi.spyOn(document, 'addEventListener')
    const postMessage = vi.fn()
    const worker = { postMessage, terminate: vi.fn(), onmessage: vi.fn() }
    vi.stubGlobal('Worker', class { constructor() { return worker } })
    vi.stubGlobal('URL', { createObjectURL: () => 'blob:test', revokeObjectURL: vi.fn() })
    try {
        const ready = initAnalytics()
        document.body.innerHTML = '<button data-ga-button="프로필 선택"></button>'
        document.querySelector('button')!.click()
        expect(postMessage).toHaveBeenCalledExactlyOnceWith({ id: 'G-TEST123456' })
        worker.onmessage({ data: {
            src: 'https://www.googletagmanager.com/gtag/js?id=G-TEST123456',
            commands: [['js', new Date()], ['config', 'G-TEST123456']],
        } })
        await ready
        expect(window.dataLayer?.map(args => Array.from(args as IArguments))).toEqual([
            ['js', expect.any(Date)], ['config', 'G-TEST123456'],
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
