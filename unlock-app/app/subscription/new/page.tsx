import React from 'react'
import { Metadata } from 'next'
import { DeploymentDisabledNotice } from '~/components/interface/DeploymentDisabledNotice'

export const metadata: Metadata = {
  title: 'New Subscription | Unlock Protocol',
  description: 'Create a new subscription with Unlock Protocol.',
}

const NewSubscriptionPage: React.FC = () => {
  return <DeploymentDisabledNotice />
}

export default NewSubscriptionPage
