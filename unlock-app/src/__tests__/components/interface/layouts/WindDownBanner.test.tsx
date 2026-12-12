// ABOUTME: Tests the site-wide wind-down banner: it states the retirement date, links to the
// ABOUTME: withdraw tool, and can be dismissed (persisted per-browser in localStorage).
import * as rtl from '@testing-library/react'
import { expect, describe, it, beforeEach } from 'vitest'
import WindDownBanner from '~/components/interface/layouts/index/WindDownBanner'

describe('WindDownBanner', () => {
  beforeEach(() => {
    try {
      localStorage.clear()
    } catch {
      // ignore
    }
  })

  it('states the retirement date and links to the withdraw tool', () => {
    expect.assertions(2)
    const wrapper = rtl.render(<WindDownBanner />)
    expect(wrapper.getByText(/January 15, 2027/)).toBeDefined()
    const link = wrapper.getByRole('link', { name: /withdraw/i })
    expect(link.getAttribute('href')).toContain(
      'unlock-protocol.github.io/unlock'
    )
  })

  it('hides itself when dismissed and stays hidden on re-render', () => {
    expect.assertions(2)
    const wrapper = rtl.render(<WindDownBanner />)
    rtl.fireEvent.click(wrapper.getByRole('button', { name: /dismiss/i }))
    expect(wrapper.queryByRole('alert')).toBeNull()

    const again = rtl.render(<WindDownBanner />)
    expect(again.queryByRole('alert')).toBeNull()
  })
})
