import { beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('layout', () => {
  let body: string
  let header: string

  beforeAll(async () => {
    body = await (await app.request('/')).text()
    header = body.match(/<header[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? ''
  })

  it('has a skip link to #main before the header', () => {
    const skip = body.indexOf('<a class="skip-link" href="#main">Skip to main content</a>')
    expect(skip).toBeGreaterThan(-1)
    expect(skip).toBeLessThan(body.indexOf('<header'))
  })

  it('gives <main> the id main', () => {
    expect(body).toMatch(/<main id="main"[^>]*>/)
  })

  it('has the site name linking to / in the header', () => {
    expect(header).toMatch(/<a class="site-name" href="\/">\s*AgentClinic\s*<\/a>/)
  })

  it('has the main navigation inside the header', () => {
    expect(header).toContain('<nav class="site-nav" aria-label="Main">')
  })

  it('marks the Home link as the current page', () => {
    expect(header).toContain('<a href="/" aria-current="page">Home</a>')
  })

  it('marks exactly one link as current', () => {
    expect(body.match(/aria-current=/g)).toHaveLength(1)
  })

  it('has the footer text', () => {
    expect(body).toMatch(
      /<footer[^>]*>[\s\S]*AgentClinic: care for agents, by appointment\.[\s\S]*<\/footer>/,
    )
  })
})
