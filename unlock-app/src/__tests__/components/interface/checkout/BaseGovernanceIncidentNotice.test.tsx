import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BaseGovernanceIncidentNotice } from '~/components/interface/checkout/BaseGovernanceIncidentNotice'

const lock = '0x01D8412eE898A74cE44187F4877Bf9303E3C16e5'

describe('BaseGovernanceIncidentNotice', () => {
  it('warns when a lock in the checkout is on Base', () => {
    expect.assertions(1)
    render(
      <BaseGovernanceIncidentNotice
        paywallConfig={{ locks: { [lock]: { network: 8453 } } }}
      />
    )
    expect(screen.getByRole('alert').textContent).toMatch(/Base/)
  })

  it('warns when the checkout default network is Base', () => {
    expect.assertions(1)
    render(
      <BaseGovernanceIncidentNotice
        paywallConfig={{ network: 8453, locks: { [lock]: {} } }}
      />
    )
    expect(screen.getByRole('alert').textContent).toMatch(/approv/i)
  })

  it('renders nothing when no lock is on Base', () => {
    expect.assertions(1)
    render(
      <BaseGovernanceIncidentNotice
        paywallConfig={{ network: 8453, locks: { [lock]: { network: 1 } } }}
      />
    )
    expect(screen.queryByRole('alert')).toBeNull()
  })
})
