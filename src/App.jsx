import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import Detalhes from './pages/Detalhes.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

const title = 'Horta comunitária — Guilherme'
const nomeCompleto = 'Guilherme Orige Kernbichler'
const ra = '26177877'
const registrosIniciais = [
  { id: 1, cultura: 'Tomate', area: 3.5, estacao: 'Verão', responsavel: `RA ${ra}` },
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

  // filter cria um novo array a partir do estado mais recente, excluindo apenas o ID escolhido.
  function removerRegistro(id) {
    setRegistros(atuais => atuais.filter(registro => registro.id !== id))
  }

  return (
    <>
      <Navbar nomeSistema={title} quantidade={quantidade} />
      <Routes>
        <Route path="/" element={<Home nomeSistema={title} nomeCompleto={nomeCompleto} quantidade={quantidade} />} />
        <Route path="/canteiros/novo" element={<Cadastro adicionarRegistro={adicionarRegistro} />} />
        <Route
          path="/canteiros"
          element={<Visualizacao title={title} registros={registros} removerRegistro={removerRegistro} />}
        />
        <Route path="/canteiros/:id" element={<Detalhes registros={registros} />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
      <Footer nomeCompleto={nomeCompleto} ra={ra} />
    </>
  )
}
