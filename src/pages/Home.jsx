import { Link } from 'react-router-dom'

// A Home recebe a identificação e a contagem do App. Ao cadastrar, o App atualiza essa contagem.
export default function Home({ nomeSistema, nomeCompleto, quantidade }) {
  return (
    <main>
      <div className="painel-inicio">
        <div>
          <h1>{nomeSistema}</h1>
          <p>Cadastre as culturas da horta e consulte a área e o responsável por cada canteiro, organizados por estação.</p>
          <p>Aluno: {nomeCompleto}</p>
          <div className="acoes">
            <Link className="botao" to="/canteiros/novo">Cadastrar canteiro</Link>
            <Link to="/canteiros">Visualizar canteiros</Link>
          </div>
        </div>
        <p className="total"><strong>{quantidade}</strong> Canteiros cadastrados</p>
      </div>
    </main>
  )
}
