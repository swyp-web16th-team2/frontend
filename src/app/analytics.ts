declare global {
    interface Window {
        dataLayer?: unknown[]
        gtag?: (...args: unknown[]) => void
    }
}

export function initAnalytics() {
    const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
    if (!import.meta.env.PROD || !id || !/^G-[A-Z0-9]+$/.test(id) || window.gtag) return

    const dataLayer = window.dataLayer ??= []
    window.gtag = function () {
        // Google 태그는 각 명령을 arguments 객체로 읽는다.
        // eslint-disable-next-line prefer-rest-params
        dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', id)

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    document.head.appendChild(script)
    document.addEventListener("click", trackButtonClick, true)
}

// 화면 이동이나 팝업 닫기로 요소가 사라지기 전에 캡처 단계에서 한 번만 기록한다.
function trackButtonClick(event: MouseEvent) {
    if (!(event.target instanceof Element)) return
    const button = event.target.closest('[data-ga-button]')
    if (!button || button.closest(':disabled, [aria-disabled="true"]')) return

    const name = button.getAttribute('data-ga-button')
    if (name) window.gtag?.('event', '버튼_클릭', { button_name: name })
}
