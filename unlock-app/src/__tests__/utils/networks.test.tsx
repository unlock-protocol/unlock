// ABOUTME: Tests for the helpers that list the networks offered when deploying a lock.
// ABOUTME: Unlock Labs is winding down, so deploying new locks is disabled on every network.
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
  it('is true on every network during wind-down', () => {
    expect.assertions(4)
    expect(isLockDeploymentDisabled(8453)).toBe(true)
    expect(isLockDeploymentDisabled(137)).toBe(true)
    expect(isLockDeploymentDisabled(1)).toBe(true)
    expect(isLockDeploymentDisabled(undefined)).toBe(true)
  })
})

describe('assertLockDeploymentEnabled', () => {
  it('throws on every network with a wind-down message', () => {
    expect.assertions(2)
    expect(() => assertLockDeploymentEnabled(1)).toThrow(/winding down/i)
    expect(() => assertLockDeploymentEnabled(137)).toThrow(/winding down/i)
  })
})

describe('useAvailableNetworks', () => {
  it('offers no networks for a new deployment', () => {
    expect.assertions(2)
    const { result } = renderHook(() => useAvailableNetworks())
    expect(result.current).toHaveLength(0)
    const all = renderHook(() => useAvailableNetworks(true))
    expect(all.result.current).toHaveLength(0)
  })
})
