import { Metadata } from 'next'
import React from 'react'
import { DeploymentDisabledNotice } from '~/components/interface/DeploymentDisabledNotice'

export const metadata: Metadata = {
  title: 'Create a New Certification',
  description:
    'Create a new certification in under five minutes with Unlock Protocol',
}

const NewCertificationPage: React.FC = () => {
  return <DeploymentDisabledNotice />
}

export default NewCertificationPage
