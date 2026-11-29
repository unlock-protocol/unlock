// ABOUTME: Tests for the helpers that list the networks offered when deploying a lock.
// ABOUTME: Covers the networks where the app refuses to deploy new locks.
import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react-hooks'
import {
  assertLockDeploymentEnabled,
  isLockDeploymentDisabled,
  useAvailableNetworks,
} from '~/utils/networks'

vi.mock('~/hooks/useProvider', () => ({
  useProvider: () => ({
    account: undefined,
    getWalletService: vi.fn(),
  }),
}))

describe('isLockDeploymentDisabled', () => {
  it('is true on Base', () => {
    expect.assertions(1)
    expect(isLockDeploymentDisabled(8453)).toBe(true)
  })

  it('is false on other networks and when the network is unknown', () => {
    expect.assertions(3)
    expect(isLockDeploymentDisabled(137)).toBe(false)
    expect(isLockDeploymentDisabled(1)).toBe(false)
    expect(isLockDeploymentDisabled(undefined)).toBe(false)
  })
})

describe('assertLockDeploymentEnabled', () => {
  it('throws on Base with a message that names the network', () => {
    expect.assertions(1)
    expect(() => assertLockDeploymentEnabled(8453)).toThrow(/Base/)
  })

  it('does not throw on other networks', () => {
    expect.assertions(1)
    expect(() => assertLockDeploymentEnabled(137)).not.toThrow()
  })
})

describe('useAvailableNetworks', () => {
  it('does not offer Base among the featured networks', () => {
    expect.assertions(2)
    const { result } = renderHook(() => useAvailableNetworks())
    const ids = result.current.map(({ value }) => value)
    expect(ids).not.toContain(8453)
    expect(ids).toContain(137)
  })

  it('does not offer Base among all the networks', () => {
    expect.assertions(2)
    const { result } = renderHook(() => useAvailableNetworks(true))
    const ids = result.current.map(({ value }) => value)
    expect(ids).not.toContain(8453)
    expect(ids).toContain(1)
  })
})
