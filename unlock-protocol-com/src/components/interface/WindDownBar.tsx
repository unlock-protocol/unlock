// ABOUTME: Site-wide bar announcing that Unlock Labs is winding down and its hosted services retire.
// ABOUTME: Links to the announcement post and the static withdraw tool for lock managers.
const RETIREMENT_DATE = 'January 15, 2027'
const ANNOUNCEMENT_PATH = '/blog/unlock-labs-wind-down'
const WITHDRAW_TOOL_URL = 'https://unlock-protocol.github.io/unlock/'

export function WindDownBar() {
  return (
    <div
      role="region"
      aria-label="Wind-down notice"
      className="px-6 py-3 text-sm text-center text-amber-900 bg-amber-50 border-b border-amber-300"
    >
      <strong>Unlock Labs is winding down.</strong> The protocol stays on-chain,
      but our hosted services will be retired on {RETIREMENT_DATE}.{' '}
      <a className="underline" href={ANNOUNCEMENT_PATH}>
        Read the announcement
      </a>{' '}
      or{' '}
      <a
        className="underline"
        href={WITHDRAW_TOOL_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        withdraw funds held by your locks
      </a>
      .
    </div>
  )
}
