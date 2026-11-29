import { it, describe, expect } from 'vitest'
import {
  getNumberOfRecurringPayments,
  shouldSkip,
} from '~/components/interface/checkout/main/utils'

describe('shouldSkip', () => {
  it('it should skip if skipRecipient is set at the root level', () => {
    expect(
      shouldSkip({
        lock: { maxRecipients: 1 },
        paywallConfig: {
          skipRecipient: true,
          locks: {
            '0x123': { maxRecipients: 1 },
          },
        },
      }).skipRecipient
    ).toBe(true)
  })
  it('it should not skip if skipRecipient is set to true but if there are metadataInputs', () => {
    expect(
      shouldSkip({
        lock: { maxRecipients: 1 },
        paywallConfig: {
          skipRecipient: true,
          metadataInputs: [
            {
              type: 'email',
              name: 'email',
              required: true,
              public: false,
            },
          ],
          locks: {
            '0x123': { maxRecipients: 1 },
          },
        },
      }).skipRecipient
    ).toBe(false)
  })

  it('it should skip if skipRecipient is set to true and if there are only hidden metadataInputs', () => {
    expect(
      shouldSkip({
        lock: { maxRecipients: 1 },
        paywallConfig: {
          skipRecipient: true,
          metadataInputs: [
            {
              type: 'hidden',
              name: 'email',
              required: true,
              public: false,
            },
          ],
          locks: {
            '0x123': { maxRecipients: 1 },
          },
        },
      }).skipRecipient
    ).toBe(true)
  })

  it('it should not skip if skipRecipient is set to true and if there are non-hidden metadataInputs', () => {
    expect(
      shouldSkip({
        lock: { maxRecipients: 1 },
        paywallConfig: {
          skipRecipient: true,
          metadataInputs: [
            {
              type: 'hidden',
              name: 'email',
              required: true,
              public: false,
            },
            {
              type: 'text',
              name: 'name',
              required: true,
              public: false,
            },
          ],
          locks: {
            '0x123': { maxRecipients: 1 },
          },
        },
      }).skipRecipient
    ).toBe(false)
  })
})

describe('getNumberOfRecurringPayments', () => {
  it('returns the configured number of renewals', () => {
    expect(getNumberOfRecurringPayments(12, 1)).toBe(12)
    expect(getNumberOfRecurringPayments('3', 137)).toBe(3)
    expect(getNumberOfRecurringPayments('forever', 10)).toBe(Infinity)
    expect(getNumberOfRecurringPayments(undefined, 1)).toBe(0)
  })

  it('returns no renewals on networks where recurring approvals are disabled', () => {
    expect(getNumberOfRecurringPayments(12, 8453)).toBe(0)
    expect(getNumberOfRecurringPayments('forever', 8453)).toBe(0)
  })
})
