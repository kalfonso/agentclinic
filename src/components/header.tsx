import { Nav } from './nav.js'

type HeaderProps = { path: string }

export function Header({ path }: HeaderProps) {
  return (
    <header class="site-header">
      <a class="site-name" href="/">
        AgentClinic
      </a>
      <Nav path={path} />
    </header>
  )
}
