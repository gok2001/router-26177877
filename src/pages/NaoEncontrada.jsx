import { Link, useLocation } from 'react-router-dom'

// A rota * exibe esta página. O hook useLocation fornece o caminho atual pelo roteador.
export default function NaoEncontrada() {
  const { pathname } = useLocation()

  return (
    <main>
      <h1>Página não encontrada</h1>
      <p>Caminho solicitado: <code>{pathname}</code></p>
      {/* Link permite voltar ao início sem recarregar o documento. */}
      <Link to="/">Voltar à página inicial</Link>
    </main>
  )
}
