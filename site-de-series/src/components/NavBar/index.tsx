import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="navbar-brand fw-bold collapse navbar-collapse">
        <ul className="navbar-nav" ms-auto>
          <li className="nav-item"><NavLink className="nav-link" to="/">Página Inicial</NavLink></li>
          <li className="nav-item"><NavLink className="nav-link" to="/sobre">Sobre</NavLink></li>
          <li className="nav-item"><NavLink className="nav-link" to="/adicionar">Cadastrar Séries</NavLink></li>
          <li className="nav-item"><NavLink className="nav-link" to="/series">Lista de Séries</NavLink></li>
        </ul>
      </div>
    </nav>
  )
}

export default NavBar