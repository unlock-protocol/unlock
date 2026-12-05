import { networks } from '@unlock-protocol/networks'
import { NetworkConfig } from '@unlock-protocol/types'
import { useEffect, useState } from 'react'
import { useProvider } from '~/hooks/useProvider'

// Unlock Labs is winding down, so the app no longer deploys new locks on any
// network. The protocol stays on-chain and existing locks are unaffected; this
// only turns off creating new locks from the UI.
export const LOCK_DEPLOYMENT_DISABLED = true

// Networks on which the app does not deploy locks (kept for when deployment is
// re-enabled). While LOCK_DEPLOYMENT_DISABLED is set, every network is disabled.
const NETWORKS_WITHOUT_LOCK_DEPLOYMENT = [8453]

export const isLockDeploymentDisabled = (network?: number): boolean => {
  if (LOCK_DEPLOYMENT_DISABLED) {
    return true
  }
  return !!network && NETWORKS_WITHOUT_LOCK_DEPLOYMENT.includes(Number(network))
}

export const assertLockDeploymentEnabled = (network?: number) => {
  if (LOCK_DEPLOYMENT_DISABLED) {
    throw new Error(
      'Unlock Labs is winding down and deploying new locks is disabled. Your existing locks are unaffected.'
    )
  }
  if (isLockDeploymentDisabled(network)) {
    throw new Error(
      `Deploying new locks on ${networks[network!]?.name || network} is disabled for now. Please pick another network.`
    )
  }
}

/**
 * A helper function that retruns the list of featured networks, or the one the user
 * is connected to if supported by Unlock!
 * @param all
 * @returns
 */
export const useAvailableNetworks = (all = false) => {
  const { getWalletService, account } = useProvider()

  const networkOptions = Object.values<NetworkConfig>(networks || {})
    ?.filter(({ featured }: NetworkConfig) => all || !!featured)
    .filter(({ id }: NetworkConfig) => !isLockDeploymentDisabled(id))
    .map(({ name, id }: NetworkConfig) => {
      return {
        label: name,
        value: id,
      }
    })

  const [availableNetworks, setAvailableNetworks] =
    useState<{ label: string; value: number }[]>(networkOptions)

  useEffect(() => {
    const filterNetworksForUser = async () => {
      // TODO: find a better way to identify if the user is connected to a network
      if (account) {
        const walletService = await getWalletService()
        const { chainId: network } =
          await walletService.signer.provider.getNetwork()
        // Add the user's network if it's suppported by Unlock (but not already featured)
        if (
          network &&
          networks[network] &&
          !networks[network].featured &&
          !isLockDeploymentDisabled(Number(network))
        ) {
          networkOptions.unshift({
            label: networks[network].name,
            value: networks[network].id,
          })
        }
        setAvailableNetworks(
          networkOptions.sort((a, b) =>
            a.value === network ? -1 : b.value === network ? 1 : 0
          )
        )
      }
    }
    filterNetworksForUser().catch((error) => {
      console.error(
        'Could not filter networks for the connected wallet:',
        error
      )
    })
  }, [account])

  return availableNetworks
}
