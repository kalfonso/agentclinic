import type { PropsWithChildren } from 'hono/jsx'

export function Main({ children }: PropsWithChildren) {
  return (
    <main id="main" class="site-main">
      {children}
    </main>
  )
}
