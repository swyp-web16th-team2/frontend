const weekdays = ['일', '월', '화', '수', '목', '금', '토요일']

export function FormatShortPromiseSchedule(date: string): string {
  const schedule = new Date(date)
  const month = schedule.getMonth() + 1
  const day = schedule.getDate()
  const weekday = weekdays[schedule.getDay()]
  const hour = schedule.getHours()
  const period = hour < 12 ? '오전' : '오후'
  const hour12 = hour % 12 || 12

  return `${month}월 ${day}일 (${weekday}) ${period} ${hour12}시 `
}
