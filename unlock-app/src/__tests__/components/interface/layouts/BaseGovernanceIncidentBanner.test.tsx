import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import BaseGovernanceIncidentBanner from '~/components/interface/layouts/index/BaseGovernanceIncidentBanner'

describe('BaseGovernanceIncidentBanner', () => {
  it('announces itself as an alert', () => {
    expect.assertions(1)
    render(<BaseGovernanceIncidentBanner />)
    expect(screen.getByRole('alert')).toBeDefined()
  })

  it('tells lock managers to withdraw funds from their locks on Base', () => {
    expect.assertions(1)
    render(<BaseGovernanceIncidentBanner />)
    expect(screen.getByRole('alert').textContent).toMatch(
      /lock managers.*withdraw.*Base/i
    )
  })

  it('tells members to revoke token approvals and links to revoke.cash', () => {
    expect.assertions(2)
    render(<BaseGovernanceIncidentBanner />)
    expect(screen.getByRole('alert').textContent).toMatch(/revoke/i)
    expect(
      screen.getByRole('link', { name: /revoke\.cash/i }).getAttribute('href')
    ).toBe('https://revoke.cash/')
  })
})
