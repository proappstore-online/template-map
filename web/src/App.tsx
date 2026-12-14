import { AppShell, matchRoute, navigate, NavBar, useRoute, type AppShellNavContext, type NavItem } from '@proappstore/sdk'
import { UpdateNotice } from '@proappstore/sdk/ui'
import { app, RECORD } from './api'
import { useRoles } from './hooks'
import { Link, Section } from './components'
import { MapPage } from './pages/MapPage'
import { ListPage } from './pages/ListPage'
import { PlacePage } from './pages/PlacePage'
import { PlaceForm } from './pages/PlaceForm'
import { MinePage } from './pages/MinePage'
import { AdminPage } from './pages/AdminPage'
import { SettingsPage } from './pages/SettingsPage'

/** The app's screens. AppShell renders them as its main navigation (<nav aria-label="Main">). */
const NAV: NavItem[] = [
  { label: 'Map', href: '/', title: 'Map — APPNAME' },
  { label: 'List', href: '/list' },
  { label: `My ${RECORD.plural}`, href: '/mine' },
  { label: 'Settings', href: '/settings' },
]

export default function App() {
  return (
    <>
      <AppShell app={app} appName="APPNAME" branding="app" nav={NAV} renderNav={(nav) => <MainNav {...nav} />} onNavigate={navigate}>
        <Screens />
      </AppShell>
      <UpdateNotice />
    </>
  )
}

function Screens() {
  const { path } = useRoute()
  if (path === '/') return <MapPage />
  if (path === '/list') return <ListPage />
  if (path === '/new') return <PlaceForm />
  if (path === '/mine') return <MinePage />
  if (path === '/admin') return <AdminPage />
  if (path === '/settings') return <SettingsPage />
  const place = matchRoute('/place/:id', path)
  if (place) return <PlacePage key={place.id} id={place.id} />
  const edit = matchRoute('/place/:id/edit', path)
  if (edit) return <PlaceForm key={edit.id} id={edit.id} />
  return <Section title="Page not found"><Link href="/" className="text-accent underline">Go to the map</Link></Section>
}

/** Managers also get Admin. Rendered inside AppShell, after sign-in, so the role lookup has a session. */
function MainNav({ items, ...nav }: AppShellNavContext) {
  const { manager } = useRoles()
  return <NavBar {...nav} items={manager ? [...items.slice(0, 3), { label: 'Admin', href: '/admin' }, ...items.slice(3)] : items} />
}