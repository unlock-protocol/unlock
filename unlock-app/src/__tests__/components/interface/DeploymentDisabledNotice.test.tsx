// ABOUTME: Tests the wind-down notice shown in place of the lock-creation forms.
// ABOUTME: It must explain that new deployments are off and link to the withdraw tool.
import * as rtl from '@testing-library/react'
import { expect, describe, it } from 'vitest'
import { DeploymentDisabledNotice } from '~/components/interface/DeploymentDisabledNotice'

describe('DeploymentDisabledNotice', () => {
  it('explains the wind-down and links to the withdraw tool', () => {
    expect.assertions(2)
    const wrapper = rtl.render(<DeploymentDisabledNotice />)
    expect(wrapper.getByText(/winding down/i)).toBeDefined()
    const link = wrapper.getByRole('link', { name: /withdraw/i })
    expect(link.getAttribute('href')).toContain(
      'unlock-protocol.github.io/unlock'
    )
  })
})
