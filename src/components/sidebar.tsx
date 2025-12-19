
import { useQuery } from '@tanstack/react-query'
import { getApps } from '../api/mock'
import { useAppStore } from '../store/useAppStore'

export function Sidebar() {
  const { data } = useQuery({ queryKey: ['apps'], queryFn: getApps })
  const setApp = useAppStore(s => s.setApp)

  return (
    <aside className="sidebar">
      {data?.map(a => (
        <button key={a.id} onClick={() => setApp(a.id)}>
          {a.name}
        </button>
      ))}
    </aside>
  )
}
