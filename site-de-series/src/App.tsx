import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import SerieForm from './components/SerieForm'
import SerieList from './components/SerieList'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import NavBar from './components/NavBar'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="App">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/series" element={<SerieList />} />
          <Route path="/adicionar" element={<SerieForm />} />
          <Route path="/editar/:id" element={<SerieForm />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<h1>Página Não Encontrada</h1>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
