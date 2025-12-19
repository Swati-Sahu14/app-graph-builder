
import { useAppStore } from '../store/useAppStore'

export function Inspector() {
  const nodeId = useAppStore(s => s.selectedNodeId)
  const tab = useAppStore(s => s.activeInspectorTab)
  const setTab = useAppStore(s => s.setTab)

  if (!nodeId) return <aside className="inspector">Select a node</aside>

  return (
    <aside className="inspector">
      <div className="tabs">
        <button onClick={() => setTab('config')} className={tab==='config'?'active':''}>Config</button>
        <button onClick={() => setTab('runtime')} className={tab==='runtime'?'active':''}>Runtime</button>
      </div>
      <div>Selected Node: {nodeId}</div>
    </aside>
  )
}
