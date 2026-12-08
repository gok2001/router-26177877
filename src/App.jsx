import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import Detalhes from './pages/Detalhes.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import { estacoes } from './estacoes.js'

const title = 'Horta comunitária — Guilherme'
const nomeCompleto = 'Guilherme Orige Kernbichler'
const ra = '26177877'
const chaveRegistros = 'horta-comunitaria-26177877.canteiros'
const registrosIniciais = [
  { id: 1, cultura: 'Tomate', area: 3.5, estacao: 'Verão', responsavel: `RA ${ra}` },
  { id: 2, cultura: 'Couve', area: 2, estacao: 'Inverno', responsavel: 'Equipe de sábado' },
  { id: 3, cultura: 'Cebolinha', area: 1.5, estacao: 'Ano todo', responsavel: 'Equipe de domingo' },
]

function registroValido(registro) {
  return registro !== null && typeof registro === 'object'
    && Number.isSafeInteger(registro.id) && registro.id > 0
    && typeof registro.cultura === 'string' && registro.cultura.trim() !== '' && registro.cultura.length <= 30
    && Number.isFinite(registro.area) && registro.area > 0
    && estacoes.includes(registro.estacao)
    && typeof registro.responsavel === 'string' && registro.responsavel.trim() !== ''
}

function carregarRegistros() {
  try {
    const texto = localStorage.getItem(chaveRegistros)
    if (texto === null) return registrosIniciais

    // JSON.parse reconstrói os dados salvos como texto. Uma lista vazia também é válida.
    const dados = JSON.parse(texto)
    if (!Array.isArray(dados) || !dados.every(registroValido)) return registrosIniciais

    const ids = new Set(dados.map(registro => registro.id))
    return ids.size === dados.length ? dados : registrosIniciais
  } catch {
    return registrosIniciais
  }
}

export default function App() {
  // Ao passar a função ao useState, a leitura acontece durante a inicialização do App.
  const [registros, setRegistros] = useState(carregarRegistros)
  const quantidade = registros.length

  // O efeito grava na montagem e quando registros muda. JSON.stringify converte o array em texto.
  useEffect(() => {
    try {
      localStorage.setItem(chaveRegistros, JSON.stringify(registros))
    } catch {
      console.warn('Não foi possível salvar os canteiros neste navegador.')
    }
  }, [registros])

  // A função recebe o array mais recente e usa spread para criar outro, preservando o anterior.
  function adicionarRegistro(novoRegistro) {
    console.log("Registro recebido no App:" + novoRegistro);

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
