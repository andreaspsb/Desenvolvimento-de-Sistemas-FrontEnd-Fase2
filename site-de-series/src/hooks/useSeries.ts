import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSeries, getSerieById, addSerie, updateSerie, deleteSerie } from '../services/serieService';
import type { Serie } from '../types';

export function useSeries() {
    const queryClient = useQueryClient();

    const seriesQuery = useQuery<Serie[], Error>({
        queryKey: ['series'],
        queryFn: getSeries,
        staleTime: 5 * 60 * 1000, // 5 minutos
    });

    const addMutation = useMutation<Serie, Error, Omit<Serie, 'id'>>({
        mutationFn: addSerie,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['series'] });
        },
        onError: (error) => {
            console.error('Erro ao adicionar série:', error);
            alert('Erro ao adicionar série. Tente novamente.');
        },
    });

    const updateMutation = useMutation<Serie, Error, Serie>({
        mutationFn: updateSerie,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['series'] });
        },
        onError: (error) => {
            console.error('Erro ao atualizar série:', error);
            alert('Erro ao atualizar série. Tente novamente.');
        },
    });

    const deleteMutation = useMutation<void, Error, number>({
        mutationFn: deleteSerie,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['series'] });
        },
        onError: (error) => {
            console.error('Erro ao excluir série:', error);
            alert('Erro ao excluir série. Tente novamente.');
        },
    });

    return {
        series: seriesQuery.data,
        isLoading: seriesQuery.isLoading,
        isError: seriesQuery.isError,
        error: seriesQuery.error,

        addSerie: addMutation.mutate,
        updateSerie: updateMutation.mutate,
        deleteSerie: deleteMutation.mutate,
        isPending: addMutation.isPending || updateMutation.isPending || deleteMutation.isPending,


    };

}

export function useSerieById(id: number | null) {
    return useQuery<Serie, Error>({
        queryKey: ['serie', id],
        queryFn: () => getSerieById(id!),
        staleTime: Infinity, // Dados de edição não precisam de refetch
        enabled: id !== null, // Só executa a query se o ID for válido
    });
}