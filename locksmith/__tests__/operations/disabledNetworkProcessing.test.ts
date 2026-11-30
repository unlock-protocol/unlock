// ABOUTME: Tests that card charges, card renewals, renewal scheduling and EventCaster mints
// ABOUTME: are all refused on networks where locksmith processing is disabled.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getCreditCardEnabledStatus } from '../../src/operations/creditCardOperations'
import { mintNFTForRsvp } from '../../src/operations/eventCasterOperations'
import PaymentProcessor from '../../src/payment/paymentProcessor'
import { renewFiatKey } from '../../src/worker/helpers/renewFiatKey'
import { createAddRenewalJobs } from '../../src/worker/tasks/renewal/addRenewalJobs'

const disabledNetwork = 8453
const lockAddress = '0x5Cd3FC283c42B4d5083dbA4a6bE5ac58fC0f0267'
const userAddress = '0xAaAdEED4c0B861cB36f4cE006a9C90BA2E43fdc2'

const mocks = vi.hoisted(() => ({
  getStripeConnectForLock: vi.fn(),
  createPricingForPurchase: vi.fn(),
  getRenewalKeys: vi.fn(async () => []),
  getPurchaser: vi.fn(),
}))

vi.mock('../../src/operations/stripeOperations', () => ({
  getStripeConnectForLock: mocks.getStripeConnectForLock,
  getStripeCustomerIdForAddress: vi.fn(),
  saveStripeCustomerIdForAddress: vi.fn(),
}))

vi.mock('../../src/utils/pricing', () => ({
  createPricingForPurchase: mocks.createPricingForPurchase,
}))

vi.mock('../../src/worker/taskUtils/getRenewalKeys', () => ({
  getRenewalKeys: mocks.getRenewalKeys,
}))

vi.mock('../../src/fulfillment/dispatcher', () => ({
  default: vi.fn(),
  getPurchaser: mocks.getPurchaser,
  getAllPurchasers: vi.fn(),
  getProviderForNetwork: vi.fn(),
}))

describe('networks without processing', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('reports card payments as disabled', async () => {
    expect.assertions(2)
    const status = await getCreditCardEnabledStatus({
      lockAddress,
      network: disabledNetwork,
    })
    expect(status).toEqual({
      creditCardEnabled: false,
      reason: 'Processing is disabled on Base',
    })
    expect(mocks.getStripeConnectForLock).not.toHaveBeenCalled()
  })

  it('does not create payment intents', async () => {
    expect.assertions(2)
    await expect(
      new PaymentProcessor().createPaymentIntent(
        userAddress,
        [userAddress],
        'cus_123',
        lockAddress,
        1000,
        disabledNetwork,
        'acct_123'
      )
    ).rejects.toThrow('Processing is disabled on Base')
    expect(mocks.createPricingForPurchase).not.toHaveBeenCalled()
  })

  it('does not charge existing payment intents', async () => {
    expect.assertions(2)
    await expect(
      new PaymentProcessor().getPaymentIntentRecordAndCharge({
        userAddress,
        lockAddress,
        recipients: [userAddress],
        network: disabledNetwork,
        paymentIntentId: 'pi_123',
        data: [],
        referrers: [],
      })
    ).rejects.toThrow('Processing is disabled on Base')
    expect(mocks.createPricingForPurchase).not.toHaveBeenCalled()
  })

  it('does not renew card subscriptions and does not ask for a retry', async () => {
    expect.assertions(2)
    const renewal = await renewFiatKey({
      lockAddress,
      userAddress,
      keyId: '1',
      network: disabledNetwork,
    })
    expect(renewal).toEqual({
      keyId: '1',
      lockAddress,
      network: disabledNetwork,
    })
    expect(mocks.getStripeConnectForLock).not.toHaveBeenCalled()
  })

  it('does not schedule renewal jobs', async () => {
    expect.assertions(2)
    const addJob = vi.fn()
    await createAddRenewalJobs(0, 60)({}, { addJob } as any)
    const scanned = mocks.getRenewalKeys.mock.calls.map(
      ([{ network }]: any) => network
    )
    expect(scanned).toContain(137)
    expect(scanned).not.toContain(disabledNetwork)
  })

  it('does not mint EventCaster RSVPs', async () => {
    expect.assertions(2)
    await expect(
      mintNFTForRsvp({
        ownerAddress: userAddress,
        contract: { address: lockAddress, network: disabledNetwork },
      })
    ).rejects.toThrow('Processing is disabled on Base')
    expect(mocks.getPurchaser).not.toHaveBeenCalled()
  })
})
