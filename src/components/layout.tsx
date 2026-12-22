import type { PropsWithChildren } from 'hono/jsx'
import { Footer } from './footer.js'
import { Header } from './header.js'
import { Main } from './main.js'

// path is the current page's path, used to mark its navigation link as current.
type LayoutProps = PropsWithChildren<{ title: string; path: string }>

export function Layout({ title, path, children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <a class="skip-link" href="#main">
          Skip to main content
        </a>
        <Header path={path} />
        <Main>{children}</Main>
        <Footer />
      </body>
    </html>
  )
}
