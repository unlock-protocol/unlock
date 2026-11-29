'use client'

// ABOUTME: Site-wide security notice about the Unlock DAO governance incident on Base.
// ABOUTME: Tells lock managers to withdraw funds and members to revoke token approvals.
const BaseGovernanceIncidentBanner = () => {
  return (
    <div
      role="alert"
      className="p-4 mt-4 text-base text-red-700 bg-red-100 border border-red-700 rounded-xl"
    >
      <p className="font-bold">Security notice for locks on Base</p>
      <p>
        A malicious governance proposal has passed in the Unlock DAO on Base and
        can be executed from December 1, 2026 at 02:27 UTC. As a precaution,
        lock managers should withdraw the funds held by their locks on Base, and
        members should revoke the token approvals they granted to locks on Base,
        for example with{' '}
        <a
          className="underline"
          href="https://revoke.cash/"
          target="_blank"
          rel="noopener noreferrer"
        >
          revoke.cash
        </a>
        .
      </p>
    </div>
  )
}

export default BaseGovernanceIncidentBanner
