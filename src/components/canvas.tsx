
import ReactFlow, { Background, Controls } from 'reactflow'
import 'reactflow/dist/style.css'
import { useQuery } from '@tanstack/react-query'
import { getGraph } from '../api/mock'
import { useAppStore } from '../store/useAppStore'

export function Canvas() {
  const appId = useAppStore(s => s.selectedAppId)!
  const setNode = useAppStore(s => s.setNode)

  const { data } = useQuery({
    queryKey: ['graph', appId],
    queryFn: () => getGraph(appId)
  })

  return (
    <div className="canvas">
      {data && (
        <ReactFlow
          nodes={data.nodes}
          edges={data.edges}
          onNodeClick={(_, n) => setNode(n.id)}
          fitView
        >
          <Background variant="dots" gap={16} size={1} />
          <Controls />
        </ReactFlow>
      )}
    </div>
  )
}
