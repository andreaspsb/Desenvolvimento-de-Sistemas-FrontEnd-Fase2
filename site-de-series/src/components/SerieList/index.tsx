import type { Serie } from "../../types"
import { useNavigate } from "react-router-dom"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSerie, getSeries, } from "../../services/serieService";

function SerieList() {

  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteSerie, onSuccess: () => queryClient.invalidateQueries({ queryKey: ['series'] })

  })


  function handleEdit(id: number) {
    navigate(`/editar/${id}`);
  }

  function handleDelete(id: number) {
    if (confirm('Tem certeza que deseja excluir esta série?')) {
      deleteMutation.mutate(id);
    }
  }

  const { data: series, isLoading, isError } = useQuery<Serie[]>({
    queryKey: ['series'],
    queryFn: getSeries,
  });

  if (isLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2">Carregando séries da API...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Erro ao carregar séries.</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Lista de séries</h2>
      </div>
      
      {(!series || series.length === 0) ? (
        <p className="alert alert-info">Nenhuma série cadastrada ainda. Que tal adicionar uma?</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Título</th>
                <th>Número de Temporadas</th>
                <th>Data de Lançamento da Temporada</th>
                <th>Diretor</th>
                <th>Produtora</th>
                <th>Categoria</th>
                <th>Data em que assistiu</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {series.map((serie) => (
                <tr key={serie.id}>
                  <td><strong>{serie.title}</strong></td>
                  <td>{serie.seasons}</td>
                  <td>{serie.releaseDate}</td>
                  <td>{serie.director}</td>
                  <td>{serie.production}</td>
                  <td>{serie.category}</td>
                  <td>{serie.watchedAt}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => handleEdit(serie.id)}>Editar</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(serie.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button className="btn btn-primary" onClick={() => navigate('/adicionar')}>Cadastrar nova série</button>

    </div>
  );
}

export default SerieList

