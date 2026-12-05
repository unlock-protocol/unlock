// ABOUTME: Wind-down notice shown instead of the lock-creation forms.
// ABOUTME: New locks can no longer be deployed from the UI; existing locks are unaffected.
import Link from 'next/link'

const WITHDRAW_TOOL_URL = 'https://unlock-protocol.github.io/unlock/'
const WIND_DOWN_POST_URL =
  'https://unlock-protocol.com/blog/unlock-labs-wind-down'

export const DeploymentDisabledNotice = () => {
  return (
    <div className="flex flex-col items-center max-w-2xl gap-6 mx-auto my-16 text-center">
      <h1 className="text-3xl font-bold">Unlock Labs is winding down</h1>
      <p className="text-lg font-light text-gray-700">
        Deploying new locks from this app has been turned off. The protocol
        stays on-chain and all of your existing locks keep working — you can
        still manage them, grant and revoke keys, and withdraw their balances.
      </p>
      <p className="text-lg font-light text-gray-700">
        If you manage locks that hold funds, please withdraw them using the
        self-serve tool below.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          href={WITHDRAW_TOOL_URL}
          className="px-6 py-3 font-medium text-white rounded-full bg-brand-ui-primary"
        >
          Withdraw your locks
        </Link>
        <Link
          href={WIND_DOWN_POST_URL}
          className="px-6 py-3 font-medium border rounded-full border-brand-ui-primary text-brand-ui-primary"
        >
          Read the announcement
        </Link>
      </div>
    </div>
  )
}

export default DeploymentDisabledNotice
