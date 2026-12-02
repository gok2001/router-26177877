import { Link } from 'react-router-dom'
import { estacoes } from '../estacoes.js'
import './Visualizacao.css'

// O App fornece o nome do sistema e os registros atuais a cada renderização.
export default function Visualizacao({ title, registros }) {
  return (
    <main className="visualizacao">
      <p>{title}</p>
      <h1>Visualização de canteiros</h1>
      <p>Canteiros cadastrados: {registros.length}</p>

      {registros.length === 0 ? (
        <p>Nenhum canteiro foi cadastrado. <Link to="/canteiros/novo">Cadastrar canteiro</Link></p>
      ) : (
        // map mantém a ordem das estações e filter seleciona os registros de cada seção.
        estacoes.map(estacao => {
          const canteiros = registros.filter(registro => registro.estacao === estacao)
          return (
            <section key={estacao}>
              <h2>{estacao}</h2>
              {canteiros.length === 0 ? (
                <p>Nenhum canteiro cadastrado nesta estação.</p>
              ) : (
                <ul className="lista-canteiros">
                  {/* map cria um card por registro. A key identifica o mesmo canteiro nas atualizações. */}
                  {canteiros.map(registro => (
                    <li key={registro.id}>
                      <Link className="card-canteiro" to={`/canteiros/${registro.id}`}>
                        <h3>{registro.cultura}</h3>
                        <p>Área: {registro.area} m²</p>
                        <p>Estação: {registro.estacao}</p>
                        <p>Responsável: {registro.responsavel}</p>
                      </Link>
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
