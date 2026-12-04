import { Route, Routes } from 'react-router'
import Mensajes from './pages/Mensajes.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Mensajes />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </main>
  )
}

export default App
