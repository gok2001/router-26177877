import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

const nomeSistema = 'Horta comunitária'
const title = 'Visualização de canteiros'
const registrosIniciais = [
  { id: 1, cultura: 'Tomate', area: 3.5, estacao: 'Verão', responsavel: 'RA 26177877' },
  { id: 2, cultura: 'Couve', area: 2, estacao: 'Inverno', responsavel: 'Equipe de sábado' },
  { id: 3, cultura: 'Cebolinha', area: 1.5, estacao: 'Ano todo', responsavel: 'Equipe de domingo' },
]

export default function App() {
  const [registros, setRegistros] = useState(registrosIniciais)
  const quantidade = registros.length

  // A função recebe o array mais recente e usa spread para criar outro, preservando o anterior.
  function adicionarRegistro(novoRegistro) {
    setRegistros(atuais => [...atuais, novoRegistro])
  }

  return (
    <>
      <Navbar nomeSistema={nomeSistema} quantidade={quantidade} />
      <Routes>
        <Route path="/" element={<Home nomeSistema={nomeSistema} quantidade={quantidade} />} />
        <Route path="/canteiros/novo" element={<Cadastro adicionarRegistro={adicionarRegistro} />} />
        <Route path="/canteiros" element={<Visualizacao title={title} registros={registros} />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </>
  )
}
