import type { Serie } from "../../types"
import { useNavigate } from "react-router-dom"
import './SerieList.css'

function SerieList(props: { series: Serie[]; onDelete: (id: string) => void }) {

  const navigate = useNavigate();

  function handleEdit(id: string) {
    navigate(`/editar/${id}`);
  }

  function handleDelete(id: string) {
    if (confirm('Tem certeza que deseja excluir esta série?')) {
      props.onDelete(id);
    }
  }

  return (
    <div className="serie-list">
      <h2>Lista de séries</h2>
      {props.series.length === 0 ? (
        <p>Nenhuma série cadastrada ainda. Que tal adicionar uma?</p>
      ) : (
      <ul>
        {props.series.map((serie) => (
          <li key={serie.id}>
            <h3>{serie.title}</h3>
            <p>Número de Temporadas: {serie.seasons}</p>
            <p>Data de Lançamento da Temporada: {serie.releaseDate}</p>
            <p>Diretor: {serie.director}</p>
            <p>Produtora: {serie.producer}</p>
            <p>Categoria: {serie.category}</p>
            <p>Data em que assistiu: {serie.watchedDate}</p>

            <button onClick={() => handleEdit(serie.id)}>Editar</button>
            <button onClick={() => handleDelete(serie.id)}>Excluir</button>

          </li>
        ))}
      </ul>
      )}
      <button onClick={() => navigate('/adicionar')}>Cadastrar nova série</button>
    </div>
  )
}

export default SerieList

