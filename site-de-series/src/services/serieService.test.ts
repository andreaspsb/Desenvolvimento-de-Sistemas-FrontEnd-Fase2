import { describe, it, expect, vi, type Mock } from 'vitest';
import { getSeries, getSerieById, deleteSerie, addSerie, updateSerie } from './serieService';
import { api } from './api';

vi.mock('./api', () => ({
  api: {
    get: vi.fn(),
    delete: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
  },
}));

describe('Serie Service', () => {
  it('deve buscar a lista de séries via requisição GET em /series', async () => {
    const mockSeries = [{ id: 1, title: 'Série de Teste' }];
    (api.get as Mock).mockResolvedValueOnce({ data: mockSeries });

    const result = await getSeries();

    expect(api.get).toHaveBeenCalledWith('/series');
    expect(result).toEqual(mockSeries);
  });

  it('deve buscar uma série pelo ID via requisição GET em /series/:id', async () => {
    const mockSerie = {
        id: 1, title: 'Breaking Bad', seasons: 5,
        releaseDate: '2008-01-20', director: 'Vince Gilligan',
        production: 'AMC', category: 'Drama', watchedAt: '2024-03-01'
    };
    (api.get as Mock).mockResolvedValueOnce({ data: mockSerie });

    const result = await getSerieById(1);

    expect(api.get).toHaveBeenCalledWith('/series/1');
    expect(result).toEqual(mockSerie);
  });

  it('deve deletar uma série pelo ID via requisição DELETE em /series/:id', async () => {
    (api.delete as Mock).mockResolvedValueOnce({});

    await deleteSerie(1);

    expect(api.delete).toHaveBeenCalledWith('/series/1');
  });

  it('deve criar uma série via requisição POST em /series', async () => {
    const novaSerie = {
        id: 2, title: 'Breaking Bad', seasons: 5,
        releaseDate: '2008-01-20', director: 'Vince Gilligan',
        production: 'AMC', category: 'Drama', watchedAt: '2024-03-01'
    };
    (api.post as Mock).mockResolvedValueOnce({ data: novaSerie });

    const result = await addSerie(novaSerie);

    expect(api.post).toHaveBeenCalledWith('/series', novaSerie);
    expect(result).toEqual(novaSerie);
  });

  it('deve atualizar uma série pelo ID via requisição PUT em /series/:id', async () => {
    const serieAtualizada = {
        id: 1, title: 'Dark Atualizado', seasons: 4,
        releaseDate: '2017-12-01', director: 'Baran bo Odar',
        production: 'Netflix', category: 'Ficção', watchedAt: '2025-01-10'
    };
    (api.put as Mock).mockResolvedValueOnce({ data: serieAtualizada });

    const result = await updateSerie(serieAtualizada);

    expect(api.put).toHaveBeenCalledWith('/series', serieAtualizada);
    expect(result).toEqual(serieAtualizada);
  });
});