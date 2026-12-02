import { googleCalendarLink, parseLocal } from '../../lib/date'
import { goldenMoment as C, type GmEvent } from './goldenMoment.config'
import type { Lang } from './ui'

const locale = (lang: Lang) => (lang === 'hi' ? 'hi-IN' : 'en-IN')

export const toDate = (iso: string) => parseLocal(iso, C.timezoneOffset)

const ordinal = (n: number) => {
  const v = n % 100
  if (v >= 11 && v <= 13) return `${n}th`
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`
}

/** "Saturday, 30th January 2027" / "शनिवार, 30 जनवरी 2027" */
export function dayText(date: string, lang: Lang = 'en') {
  const d = toDate(`${date}T12:00:00`)
  const parts = new Intl.DateTimeFormat(locale(lang), { timeZone: C.timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(d)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = lang === 'en' ? ordinal(Number(get('day'))) : get('day')
  return `${get('weekday')}, ${day} ${get('month')} ${get('year')}`
}

export function dayParts(date: string, lang: Lang = 'en') {
  const d = toDate(`${date}T12:00:00`)
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale(lang), { timeZone: C.timeZone, ...o }).format(d)
  return { weekday: f({ weekday: 'long' }), day: f({ day: '2-digit' }), month: f({ month: 'long' }), monthShort: f({ month: 'short' }) }
}

const clock = (d: Date) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: C.timeZone, hour: 'numeric', minute: '2-digit', hour12: true }).format(d).replace(/\b(am|pm)\b/i, (m) => m.toUpperCase())

/** "6:00 PM" or, when the event has an end, "12:00 PM – 3:00 PM". */
export function timeText(e: GmEvent) {
  const start = toDate(e.start)
  if (!e.end) return clock(start)
  return `${clock(start)} – ${clock(toDate(`${e.start.slice(0, 10)}T${e.end}:00`))}`
}

export const mapsUrl = () => C.venue.mapLink ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.venue.mapQuery)}`

export function calendarUrl(e: GmEvent) {
  return googleCalendarLink({
    title: `${e.name.en} · ${C.bride.name.en} & ${C.groom.name.en}'s Wedding`,
    start: toDate(e.start),
    hours: e.hours,
    details: `${C.host.name.en} ${C.host.invite.en} ${C.bride.name.en}.\n\nDirections: ${mapsUrl()}`,
    location: `${C.venue.name.en}, ${C.venue.address.en}`,
  })
}

export const firstEvent = () => C.days[0].events[0]
