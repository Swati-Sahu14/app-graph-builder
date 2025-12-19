
export type App = { id: string; name: string }

export const getApps = (): Promise<App[]> =>
  new Promise((res) =>
    setTimeout(() => res([
      { id: 'app-1', name: 'supertokens-go' },
      { id: 'app-2', name: 'supertokens-java' }
    ]), 600)
  )

export const getGraph = (appId: string) =>
  new Promise<any>((res) =>
    setTimeout(() => res({
      nodes: [
        { id: '1', position: { x: 0, y: 0 }, data: { label: 'API', value: 20, status: 'Healthy' } },
        { id: '2', position: { x: 200, y: 0 }, data: { label: 'Postgres', value: 40, status: 'Degraded' } },
        { id: '3', position: { x: 100, y: 150 }, data: { label: 'Redis', value: 60, status: 'Down' } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e1-3', source: '1', target: '3' }
      ]
    }), 800)
  )
