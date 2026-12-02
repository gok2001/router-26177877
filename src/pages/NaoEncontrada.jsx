import { Link, useLocation } from 'react-router-dom'

// A rota * abre esta página sem props. useLocation lê o endereço diretamente do roteador.
export default function NaoEncontrada() {
  const { pathname } = useLocation()

  return (
    <main>
      <div className="painel">
        <h1>Página não encontrada</h1>
        <p>Caminho solicitado: <code>{pathname}</code></p>
        {/* Link permite voltar ao início sem recarregar o documento. */}
        <Link className="botao" to="/">Voltar à página inicial</Link>
      </div>
    </main>
  )
}
