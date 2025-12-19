
import { Canvas } from './components/canvas'
import { Sidebar } from './components/sidebar'
import { Inspector } from './components/inspector'
import './styles.css'

export function App() {
  return (
    <div className="app">
      <Sidebar />
      <Canvas />
      <Inspector />
    </div>
  )
}
