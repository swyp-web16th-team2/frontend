const weekdays = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']

export function FormatPromiseSchedule(date: string): string {
  const schedule = new Date(date)
  const year = String(schedule.getFullYear()).slice(-2).padStart(2, '0')
  const month = String(schedule.getMonth() + 1).padStart(2, '0')
  const day = String(schedule.getDate()).padStart(2, '0')
  const weekday = weekdays[schedule.getDay()]
  const hour = schedule.getHours()

  return `${year}년 ${month}월 ${day}일 ${weekday} ${hour}시`
}
