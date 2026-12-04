import { Metadata } from 'next'
import React from 'react'
import { DeploymentDisabledNotice } from '~/components/interface/DeploymentDisabledNotice'

export const metadata: Metadata = {
  title: 'Create a New Event',
  description:
    'Create event tickets and landing pages for your conference, event, or meetup in under five minutes with Unlock Protocol',
}

const NewEventPage: React.FC = () => {
  return <DeploymentDisabledNotice />
}

export default NewEventPage
