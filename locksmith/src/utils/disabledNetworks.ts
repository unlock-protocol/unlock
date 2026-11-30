// ABOUTME: Networks on which locksmith does not process anything: it sends no transactions,
// ABOUTME: charges no cards and renews no memberships for locks deployed there.
import networks from '@unlock-protocol/networks'

const NETWORKS_WITHOUT_PROCESSING = [8453]

export const isNetworkProcessingDisabled = (
  network?: number | string
): boolean => {
  return !!network && NETWORKS_WITHOUT_PROCESSING.includes(Number(network))
}

export const assertNetworkProcessingEnabled = (network?: number | string) => {
  if (isNetworkProcessingDisabled(network)) {
    throw new Error(
      `Processing is disabled on ${networks[Number(network)]?.name || network}`
    )
  }
}
