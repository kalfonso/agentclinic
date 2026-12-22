import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { html } from 'hono/html'
import { HomePage } from './pages/home.js'

export const app = new Hono()

// Serve files in public/, such as /styles.css. The path is relative to where the server starts.
app.use('/*', serveStatic({ root: './public' }))

// Hono JSX does not output a doctype, so add it here.
app.get('/', (c) => c.html(html`<!doctype html>${<HomePage />}`))
