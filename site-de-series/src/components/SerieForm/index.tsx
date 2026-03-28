import type { Serie } from "../../types"
import { useNavigate, useParams } from "react-router-dom"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getSerieById, addSerie, updateSerie } from "../../services/serieService"

function SerieForm() {

  const { id } = useParams();
  const { data: serieParaEditar } = useQuery<Serie>({
    queryKey: ['serie', id],
    queryFn: () => getSerieById(Number(id)),
    enabled: !!id,
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: (serie: Serie) => addSerie(serie),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['series'] });
      navigate('/series')
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ serie }: { serie: Serie }) => updateSerie(serie),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['series'] });
      navigate('/series')
    },
  });

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const title = (formData.get('title') as string)?.trim();
    const seasonsRaw = (formData.get('seasons') as string)?.trim();
    const seasons = Number(seasonsRaw);
    const releaseDate = (formData.get('releaseDate') as string)?.trim();
    const director = (formData.get('director') as string)?.trim();
    const production = (formData.get('production') as string)?.trim();
    const category = (formData.get('category') as string)?.trim();
    const watchedAt = (formData.get('watchedAt') as string)?.trim();

    if (!Number.isInteger(seasons) || seasons <= 0) {
      return;
    }

    const newSerie: Serie = {
      id: id ? serieParaEditar!.id : Date.now(),
      title: title,
      seasons: seasons,
      releaseDate: releaseDate,
      director: director,
      production: production,
      category: category,
      watchedAt: watchedAt
    };

    if (id) {
      updateMutation.mutate({ serie: newSerie });
    } else {
      addMutation.mutate(newSerie);
    }
  }

  return (
    <div className="container py-4">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
        <div className="card-body">
          <h2 className="card-title mb-4">{id ? 'Editar Série' : 'Adicionar Série'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="title" className="form-label">Título:</label>
              <input type="text" id="title" name="title" className="form-control" defaultValue={serieParaEditar?.title} placeholder="Título" required />
            </div>
            <div className="mb-3">
              <label htmlFor="seasons" className="form-label">Número de Temporadas:</label>
              <input type="number" id="seasons" name="seasons" className="form-control" defaultValue={serieParaEditar?.seasons} placeholder="Número de Temporadas" min="1" required />
            </div>
            <div className="mb-3">
              <label htmlFor="releaseDate" className="form-label">Data de Lançamento da Temporada:</label>
              <input type="date" id="releaseDate" name="releaseDate" className="form-control" defaultValue={serieParaEditar?.releaseDate} placeholder="Data de Lançamento da Temporada" required />
            </div>
            <div className="mb-3">
              <label htmlFor="director" className="form-label">Diretor:</label>
              <input type="text" id="director" name="director" className="form-control" defaultValue={serieParaEditar?.director} placeholder="Diretor" required />
            </div>
            <div className="mb-3">
              <label htmlFor="production" className="form-label">Produtora:</label>
              <input type="text" id="production" name="production" className="form-control" defaultValue={serieParaEditar?.production} placeholder="Produtora" required />
            </div>
            <div className="mb-3">
              <label htmlFor="category" className="form-label">Categoria:</label>
              <input type="text" id="category" name="category" className="form-control" defaultValue={serieParaEditar?.category} placeholder="Categoria" required />
            </div>
            <div className="mb-3">
              <label htmlFor="watchedAt" className="form-label">Data em que assistiu:</label>
              <input type="date" id="watchedAt" name="watchedAt" className="form-control" defaultValue={serieParaEditar?.watchedAt} placeholder="Data em que assistiu" required />
            </div>
            <button type="submit" className="btn btn-primary"> {id ? 'Salvar Alterações' : 'Adicionar Série'}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SerieForm