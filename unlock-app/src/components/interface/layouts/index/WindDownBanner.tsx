'use client'

// ABOUTME: Site-wide notice that Unlock Labs is winding down and the dashboard will be retired.
// ABOUTME: Tells managers to withdraw funds via the static tool; dismissible, persisted per-browser.
import { useEffect, useState } from 'react'

const RETIREMENT_DATE = 'January 15, 2027'
const WITHDRAW_TOOL_URL = 'https://unlock-protocol.github.io/unlock/'
const ANNOUNCEMENT_URL =
  'https://unlock-protocol.com/blog/unlock-labs-wind-down'
const DISMISSED_KEY = 'unlock-winddown-banner-dismissed'

const WindDownBanner = () => {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISSED_KEY) === '1')
    } catch {
      // localStorage may be unavailable (private mode); show the banner.
    }
  }, [])

  if (dismissed) {
    return null
  }

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Ignore: dismissal simply won't persist across reloads.
    }
    setDismissed(true)
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-4 p-4 mt-4 text-base border rounded-xl text-amber-900 bg-amber-50 border-amber-300"
    >
      <div className="flex-1">
        <p className="font-bold">Unlock Labs is winding down</p>
        <p>
          This dashboard will be retired on {RETIREMENT_DATE}. The protocol
          stays on-chain and your locks keep working, but please{' '}
          <a
            className="underline"
            href={WITHDRAW_TOOL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            withdraw any funds held by your locks
          </a>{' '}
          before then.{' '}
          <a
            className="underline"
            href={ANNOUNCEMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the announcement
          </a>
          .
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="font-bold text-amber-900"
      >
        ✕
      </button>
    </div>
  )
}

export default WindDownBanner
