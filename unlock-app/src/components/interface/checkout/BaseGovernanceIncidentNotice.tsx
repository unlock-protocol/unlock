'use client'

// ABOUTME: Checkout security notice about the Unlock DAO governance incident on Base.
// ABOUTME: Shown only when a lock in the checkout configuration is on Base.
const BASE_NETWORK = 8453

interface BaseGovernanceIncidentNoticeProps {
  paywallConfig: {
    network?: number
    locks: Record<string, { network?: number }>
  }
}

export function BaseGovernanceIncidentNotice({
  paywallConfig,
}: BaseGovernanceIncidentNoticeProps) {
  const hasLockOnBase = Object.values(paywallConfig.locks || {}).some(
    (lock) => (lock.network || paywallConfig.network) === BASE_NETWORK
  )

  if (!hasLockOnBase) {
    return null
  }

  return (
    <div
      role="alert"
      className="px-3 py-2 mx-6 text-xs text-red-700 bg-red-100 border border-red-700 rounded-lg"
    >
      <span className="font-bold">Security notice:</span> a malicious governance
      proposal has passed in the Unlock DAO on Base. Until it is resolved,
      tokens you approve for a purchase on Base (such as USDC) may be at risk.
    </div>
  )
}
