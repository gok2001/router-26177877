import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/canteiros/novo" element={<Cadastro />} />
      <Route path="/canteiros" element={<Visualizacao />} />
      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  )
}
