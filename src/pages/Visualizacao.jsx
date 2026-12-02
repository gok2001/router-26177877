// O App passa o título e o array atual. O tamanho do array acompanha cada novo cadastro.
export default function Visualizacao({ title, registros }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>Canteiros cadastrados: {registros.length}</p>
    </main>
  )
}
