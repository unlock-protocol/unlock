// ABOUTME: Tests for the list of networks on which locksmith does not process anything:
// ABOUTME: no transactions, no card charges and no renewals.
import { describe, expect, it } from 'vitest'
import {
  assertNetworkProcessingEnabled,
  isNetworkProcessingDisabled,
} from '../../src/utils/disabledNetworks'

describe('disabledNetworks', () => {
  it('disables processing on Base', () => {
    expect(isNetworkProcessingDisabled(8453)).toBe(true)
    expect(isNetworkProcessingDisabled('8453')).toBe(true)
  })

  it('keeps processing on other networks', () => {
    expect(isNetworkProcessingDisabled(1)).toBe(false)
    expect(isNetworkProcessingDisabled(137)).toBe(false)
    expect(isNetworkProcessingDisabled(84532)).toBe(false)
    expect(isNetworkProcessingDisabled(undefined)).toBe(false)
  })

  it('throws when asserting on a disabled network', () => {
    expect(() => assertNetworkProcessingEnabled(8453)).toThrow(
      'Processing is disabled on Base'
    )
    expect(() => assertNetworkProcessingEnabled(137)).not.toThrow()
  })
})
