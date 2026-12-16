/** Weekday opening hours, shared by the timetable and the hero card. */
export const weekdayHours = '9.00 – 19.00'

export const timetable: readonly { day: string; time: string; closed?: boolean }[] = [
  { day: 'Lunedì', time: 'Chiuso', closed: true },
  { day: 'Martedì – Venerdì', time: weekdayHours },
  { day: 'Sabato', time: '9.00 – 12.00' },
  { day: 'Domenica', time: 'Chiuso', closed: true },
]
