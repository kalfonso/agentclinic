import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('GET /', () => {
  it('returns status 200', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(200)
  })

  it('has an HTML content type', async () => {
    const res = await app.request('/')
    expect(res.headers.get('content-type')).toMatch(/^text\/html/)
  })

  it('starts with the doctype', async () => {
    const body = await (await app.request('/')).text()
    expect(body.startsWith('<!doctype html>')).toBe(true)
  })

  it('contains the heading', async () => {
    const body = await (await app.request('/')).text()
    expect(body).toContain('<h1>AgentClinic</h1>')
  })
})
