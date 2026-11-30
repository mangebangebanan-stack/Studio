import { NavLink, Outlet } from 'react-router'
import { LayoutDashboard, Users, FolderKanban, ListTodo, CalendarDays, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/clients', label: 'Clients', icon: Users },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/todos', label: 'To-Dos', icon: ListTodo },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
]

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
  }`

const tabClass = ({ isActive }) =>
  `flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium ${
    isActive ? 'text-accent-600' : 'text-stone-500'
  }`

export default function Layout() {
  const { user, signOut } = useAuth()

  return (
    <div className="flex h-full">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-stone-200 bg-white md:flex">
        <div className="flex items-center gap-2 px-5 py-6">
          <span className="grid size-8 place-items-center rounded-md bg-stone-900 text-xs font-bold tracking-tight text-white">
            ME
          </span>
          <span className="text-sm font-semibold tracking-tight">Studio</span>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-stone-200 p-3">
          <p className="truncate px-3 pb-2 text-xs text-stone-500">{user?.email}</p>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 md:hidden">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-md bg-stone-900 text-[10px] font-bold text-white">
              ME
            </span>
            <span className="text-sm font-semibold">Studio</span>
          </div>
          <button onClick={signOut} aria-label="Sign out" className="p-1 text-stone-500">
            <LogOut className="size-5" />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-6 pb-24 md:px-10 md:py-10 md:pb-10">
          <Outlet />
        </main>

        {/* Mobile bottom tabs */}
        <nav className="fixed inset-x-0 bottom-0 flex border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={tabClass}>
              <Icon className="size-5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
