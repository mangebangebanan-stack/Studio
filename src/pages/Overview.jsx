import { useEffect, useState } from 'react'
import { Users, FolderKanban, ListTodo, CheckCircle2, AlertCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import PageHeader from '../components/PageHeader'

// Also acts as a connection + RLS test: if these counts load, you're wired up.
const TABLES = [
  { table: 'clients', label: 'Clients', icon: Users },
  { table: 'projects', label: 'Projects', icon: FolderKanban },
  { table: 'todos', label: 'Open to-dos', icon: ListTodo, filter: (q) => q.eq('completed', false) },
]

export default function Overview() {
  const [counts, setCounts] = useState({})
  const [error, setError] = useState('')

  useEffect(() => {
    TABLES.forEach(async ({ table, filter }) => {
      let q = supabase.from(table).select('*', { count: 'exact', head: true })
      if (filter) q = filter(q)
      const { count, error } = await q
      if (error) setError(`${table}: ${error.message}`)
      else setCounts((c) => ({ ...c, [table]: count }))
    })
  }, [])

  return (
    <>
      <PageHeader title="Overview" subtitle="Your studio at a glance" />

      {error ? (
        <p className="mb-6 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
        </p>
      ) : (
        Object.keys(counts).length === TABLES.length && (
          <p className="mb-6 flex items-center gap-2 text-sm text-emerald-700">
            <CheckCircle2 className="size-4" /> Connected to Supabase
          </p>
        )
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {TABLES.map(({ table, label, icon: Icon }) => (
          <div key={table} className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-sm font-medium">{label}</span>
              <Icon className="size-4" />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{counts[table] ?? '–'}</p>
          </div>
        ))}
      </div>
    </>
  )
}
