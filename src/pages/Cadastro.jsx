import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { estacoes } from '../estacoes.js'
import './Cadastro.css'

const limiteCultura = 30

// O App fornece adicionarRegistro. Cada campo é controlado pelo estado local do formulário.
export default function Cadastro({ adicionarRegistro }) {
  const [cultura, setCultura] = useState('')
  const [area, setArea] = useState('')
  const [estacao, setEstacao] = useState('')
  const [responsavel, setResponsavel] = useState('')
  const [erro, setErro] = useState('')
  const navegar = useNavigate()

  // O envio valida os campos, passa o canteiro ao App e usa a função de useNavigate para abrir a lista.
  function salvar(e) {
    e.preventDefault()
    const areaNumerica = Number(area)

    if (!cultura.trim() || !responsavel.trim()) {
      setErro('Preencha Cultura e Responsável com texto além de espaços.')
      return
    }
    if (cultura.length > limiteCultura) {
      setErro('A cultura deve ter no máximo 30 caracteres.')
      return
    }
    if (!Number.isFinite(areaNumerica) || areaNumerica <= 0) {
      setErro('Informe uma área maior que zero.')
      return
    }
    if (!estacoes.includes(estacao)) {
      setErro('Selecione uma estação.')
      return
    }

    adicionarRegistro({
      id: Date.now(),
      cultura: cultura.trim(),
      area: areaNumerica,
      estacao,
      responsavel: responsavel.trim(),
    })
    navegar('/canteiros')
  }

  return (
    <main>
      <h1>Cadastro de canteiro</h1>
      <form className="form-cadastro" onSubmit={salvar} onChange={() => setErro('')}>
        <label htmlFor="cultura">Cultura</label>
        <input id="cultura" type="text" required maxLength={limiteCultura}
          value={cultura} onChange={e => setCultura(e.target.value)} aria-describedby="contagem-cultura" />
        <small id="contagem-cultura">
          {cultura.length}/{limiteCultura}
          {cultura.length === limiteCultura && ' — Limite de 30 caracteres atingido.'}
        </small>

        <label htmlFor="area">Área (m²)</label>
        <input id="area" type="number" required step="any" value={area}
          onChange={e => setArea(e.target.value)} />

        <label htmlFor="estacao">Estação</label>
        <select id="estacao" required value={estacao} onChange={e => setEstacao(e.target.value)}>
          <option value="">Selecione uma estação</option>
          {estacoes.map(opcao => <option key={opcao}>{opcao}</option>)}
        </select>

        <label htmlFor="responsavel">Responsável</label>
        <input id="responsavel" type="text" required value={responsavel}
          onChange={e => setResponsavel(e.target.value)} />

        {erro && <p role="alert">{erro}</p>}
        <button type="submit">Cadastrar canteiro</button>
      </form>
    </main>
  )
}
