export type NavItem = { href: string; label: string }

// Link only to pages that exist. Each phase that adds a page adds its link here.
export const navItems: NavItem[] = [{ href: '/', label: 'Home' }]

type NavProps = { path: string }

export function Nav({ path }: NavProps) {
  return (
    <nav class="site-nav" aria-label="Main">
      <ul>
        {navItems.map((item) => (
          <li>
            <a href={item.href} aria-current={item.href === path ? 'page' : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
