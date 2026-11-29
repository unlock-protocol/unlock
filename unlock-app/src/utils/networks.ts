import { networks } from '@unlock-protocol/networks'
import { NetworkConfig } from '@unlock-protocol/types'
import { useEffect, useState } from 'react'
import { useProvider } from '~/hooks/useProvider'

// Networks on which the app does not deploy locks.
const NETWORKS_WITHOUT_LOCK_DEPLOYMENT = [8453]

export const isLockDeploymentDisabled = (network?: number): boolean => {
  return !!network && NETWORKS_WITHOUT_LOCK_DEPLOYMENT.includes(Number(network))
}

export const assertLockDeploymentEnabled = (network?: number) => {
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
    filterNetworksForUser()
  }, [account])

  return availableNetworks
}
