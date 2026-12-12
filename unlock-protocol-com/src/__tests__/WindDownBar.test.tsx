// ABOUTME: Tests the site-wide wind-down bar on unlock-protocol.com: it announces the wind-down,
// ABOUTME: states the retirement date and links to the announcement and the withdraw tool.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { WindDownBar } from '../components/interface/WindDownBar'

describe('WindDownBar', () => {
  const html = renderToStaticMarkup(<WindDownBar />)

  it('announces the wind-down and the retirement date', () => {
    expect.assertions(2)
    expect(html).toContain('Unlock Labs is winding down')
    expect(html).toContain('January 15, 2027')
  })

  it('links to the announcement and the withdraw tool', () => {
    expect.assertions(2)
    expect(html).toContain('href="/blog/unlock-labs-wind-down"')
    expect(html).toContain('href="https://unlock-protocol.github.io/unlock/"')
  })
})
