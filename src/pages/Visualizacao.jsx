import { useState } from 'react'
import { Link } from 'react-router-dom'
import { estacoes } from '../estacoes.js'
import './Visualizacao.css'

// O App fornece o título, os registros e a função que atualiza a lista após a confirmação.
export default function Visualizacao({ title, registros, removerRegistro }) {
  // Só esta página usa a busca. O array de registros continua no App.
  const [busca, setBusca] = useState('')
  const termo = busca.trim().toLowerCase()
  // filter seleciona as culturas que contêm o trecho pesquisado com includes.
  const encontrados = registros.filter(registro => registro.cultura.toLowerCase().includes(termo))

  function confirmarRemocao(registro) {
    if (window.confirm(`Remover o canteiro de ${registro.cultura}?`)) {
      removerRegistro(registro.id)
    }
  }

  return (
    <main className="visualizacao">
      <p>{title}</p>
      <h1>Visualização de canteiros</h1>
      {registros.length > 0 && (
        <div className="busca-cultura">
          <label htmlFor="busca-cultura">Buscar por cultura</label>
          <div className="controles-busca">
            <input
              id="busca-cultura"
              type="search"
              placeholder="Digite parte do nome da cultura"
              value={busca}
              onChange={evento => setBusca(evento.target.value)}
            />
            <button type="button" onClick={() => setBusca('')}>Limpar busca</button>
          </div>
        </div>
      )}
      <p role="status">Canteiros encontrados: {encontrados.length} de {registros.length}</p>

      {registros.length === 0 ? (
        <p>Nenhum canteiro foi cadastrado. <Link to="/canteiros/novo">Cadastrar canteiro</Link></p>
      ) : encontrados.length === 0 ? (
        <p>Nenhuma cultura corresponde à busca.</p>
      ) : (
        // map mantém a ordem das estações e filter seleciona os registros de cada seção.
        estacoes.map(estacao => {
          const canteiros = encontrados.filter(registro => registro.estacao === estacao)
          if (termo && canteiros.length === 0) return null
          return (
            <section key={estacao}>
              <h2>{estacao}</h2>
              {canteiros.length === 0 ? (
                <p>Nenhum canteiro cadastrado nesta estação.</p>
              ) : (
                <ul className="lista-canteiros">
                  {/* map cria um card por registro. A key identifica o mesmo canteiro nas atualizações. */}
                  {canteiros.map(registro => (
                    <li key={registro.id} className="card-canteiro">
                      <Link className="link-detalhes" to={`/canteiros/${registro.id}`}>
                        <h3>{registro.cultura}</h3>
                        <p>Área: {registro.area} m²</p>
                        <p>Estação: {registro.estacao}</p>
                        <p>Responsável: {registro.responsavel}</p>
                      </Link>
                      <button
                        type="button"
                        className="botao-remover"
                        aria-label={`Remover canteiro de ${registro.cultura}`}
                        onClick={() => confirmarRemocao(registro)}
                      >
                        Remover
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        })
      )}
    </main>
  )
}
