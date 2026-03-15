import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <nav className="navbar">
      <ul>
        <li><NavLink to="/">Página Inicial</NavLink></li>
        <li><NavLink to="/sobre">Sobre</NavLink></li>
        <li><NavLink to="/adicionar">Cadastrar Séries</NavLink></li>
        <li><NavLink to="/series">Lista de Séries</NavLink></li>
      </ul>
    </nav>
  )
}

export default NavBar