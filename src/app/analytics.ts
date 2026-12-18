import { partytownSnippet } from '@qwik.dev/partytown/integration'

declare global {
    interface Window {
        dataLayer?: unknown[]
        gtag?: (...args: unknown[]) => void
    }
}

export function initAnalytics() {
    const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
    if (!import.meta.env.PROD || !id || !/^G-[A-Z0-9]+$/.test(id) || window.gtag) return

    window.dataLayer ??= []
    window.gtag = function () {
        // Google 태그는 각 명령을 arguments 객체로 읽는다.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', id)
    document.addEventListener('click', trackButtonClick, true)

    const script = document.createElement('script')
    script.type = 'text/partytown'
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    const bootstrap = document.createElement('script')
    bootstrap.textContent = partytownSnippet({
        forward: [['dataLayer.push', { preserveBehavior: true }]],
    })
    document.head.append(script, bootstrap)
}

// 화면 이동이나 팝업 닫기로 요소가 사라지기 전에 캡처 단계에서 한 번만 기록한다.
function trackButtonClick(event: MouseEvent) {
    if (!(event.target instanceof Element)) return
    const button = event.target.closest('[data-ga-button]')
    if (!button || button.closest(':disabled, [aria-disabled="true"]')) return

    const name = button.getAttribute('data-ga-button')
    if (name) window.gtag?.('event', '버튼_클릭', { button_name: name })
}
