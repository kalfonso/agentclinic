import { Hono } from 'hono'
import { html } from 'hono/html'
import { HomePage } from './views/home.js'

export const app = new Hono()

// Hono JSX does not output a doctype, so add it here.
app.get('/', (c) => c.html(html`<!doctype html>${<HomePage />}`))
