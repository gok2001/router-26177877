import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar({ nomeSistema, quantidade }) {
  return (
    <nav className="navbar" aria-label="Navegação principal">
      <strong>{nomeSistema}</strong>
      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/canteiros/novo" end>Cadastro</NavLink>
        <NavLink to="/canteiros" end>Canteiros ({quantidade})</NavLink>
      </div>
    </nav>
  )
}
