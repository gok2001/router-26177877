export default function Footer({ nomeCompleto, ra }) {
  return (
    <footer>
      <strong>{nomeCompleto}</strong>
      <span>RA {ra}</span>
    </footer>
  )
}
