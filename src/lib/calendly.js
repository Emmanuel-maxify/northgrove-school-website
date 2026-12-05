import { CALENDLY_URL } from '../data/content'

// Opens the Calendly popup widget when the Calendly script has loaded,
// and falls back to opening the booking page in a new tab.
export function openCalendly(e) {
  if (e) e.preventDefault()
  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url: CALENDLY_URL })
  } else {
    window.open(CALENDLY_URL, '_blank', 'noopener')
  }
}
