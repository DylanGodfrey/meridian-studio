/// <reference types="vite/client" />
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import * as React from 'react'
import { DefaultCatchBoundary } from '~/components/DefaultCatchBoundary'
import { NotFound } from '~/components/NotFound'
import appCss from '~/styles/app.css?url'
import { seo } from '~/utils/seo'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      ...seo({
        title:
          'Meridian Design Studio',
        description: `Meridian Design Studio`,
      }),
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600&family=Poppins:ital,wght@0,400;0,500;0,600;1,400;1,600&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      { rel: 'manifest', href: '/site.webmanifest', color: '#fffff' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
    scripts: [
      {
        src: '/customScript.js',
        type: 'text/javascript',
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
})

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process',  label: 'Our Process' },
  { href: '#work',     label: 'Recent Work' },
  { href: '#pricing',  label: 'Pricing' },
  { href: '#contact',  label: 'Contact' },
]

function RootDocument({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const close = () => setMenuOpen(false)

  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        <nav className="nav">
          <div className="nav-inner">
            <Link to="/" className="nav-logo" onClick={close}>Meridian<span>.</span></Link>

            {/* Desktop links */}
            <ul className="nav-links">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="nav-link">{label}</a>
                </li>
              ))}
            </ul>

            {/* Hamburger button — mobile only */}
            <button
              className={`nav-hamburger${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>

          {/* Mobile drawer */}
          <div className={`nav-drawer${menuOpen ? ' is-open' : ''}`}>
            <ul>
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="nav-drawer-link" onClick={close}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Backdrop */}
        {menuOpen && <div className="nav-backdrop" onClick={close} />}

        {children}
        <TanStackRouterDevtools position="bottom-right" />
        <Scripts />
      </body>
    </html>
  )
}
