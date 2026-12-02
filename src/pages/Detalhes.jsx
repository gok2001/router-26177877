import { Link, useParams } from 'react-router-dom'

// O App fornece os registros atuais. useParams lê o trecho :id da URL como texto.
export default function Detalhes({ registros }) {
  const { id } = useParams()
  // find devolve o canteiro cujo ID numérico, escrito como texto, coincide com o da URL.
  const registro = registros.find(canteiro => String(canteiro.id) === id)

  return (
    <main>
      <div className="painel">
        <h1>Detalhes do canteiro</h1>
        {registro ? (
          <>
            <p><strong>ID:</strong> {registro.id}</p>
            <p><strong>Cultura:</strong> {registro.cultura}</p>
            <p><strong>Área:</strong> {registro.area} m²</p>
            <p><strong>Estação:</strong> {registro.estacao}</p>
            <p><strong>Responsável:</strong> {registro.responsavel}</p>
          </>
        ) : (
          <p>Canteiro não encontrado.</p>
        )}
        <Link className="botao" to="/canteiros">Voltar à visualização de canteiros</Link>
      </div>
    </main>
  )
}
