// O App fornece o nome do sistema e a quantidade calculada a partir dos registros.
export default function Home({ nomeSistema, quantidade }) {
  return (
    <main>
      <h1>{nomeSistema}</h1>
      <p>Nome do aluno: Guilherme</p>
      <p>Canteiros cadastrados: {quantidade}</p>
    </main>
  )
}
