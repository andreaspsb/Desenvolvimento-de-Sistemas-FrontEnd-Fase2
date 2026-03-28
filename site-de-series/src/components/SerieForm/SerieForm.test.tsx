import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SerieForm from './index'

const mockNavigate = vi.fn()
const useQueryMock = vi.fn()
const mockMutate = vi.fn()
let mockRouteParams = {}

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom')
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useParams: () => mockRouteParams,
    }
})

vi.mock('@tanstack/react-query', () => ({
    useQuery: () => useQueryMock(),
    useMutation: (options: any) => ({
        mutate: (...args: any[]) => {
            mockMutate(...args)
            options?.onSuccess?.()
        },
    }),
    useQueryClient: () => ({ invalidateQueries: vi.fn() }),
}))

describe('SerieForm', () => {
    beforeEach(() => {
        mockRouteParams = {}
        vi.clearAllMocks()

        useQueryMock.mockReturnValue({
            data: undefined,
            isLoading: false,
        })
    })

    it('chama mutate com dados válidos e navega para /series', () => {
        vi.spyOn(Date, 'now').mockReturnValue(123456)

        render(
            <MemoryRouter>
                <SerieForm />
            </MemoryRouter>
        )

        fireEvent.change(screen.getByLabelText(/título/i), { target: { value: 'Dark' } })
        fireEvent.change(screen.getByLabelText(/número de temporadas/i), { target: { value: '3' } })
        fireEvent.change(screen.getByLabelText(/data de lançamento da temporada/i), { target: { value: '2017-12-01' } })
        fireEvent.change(screen.getByLabelText(/diretor/i), { target: { value: 'Baran bo Odar' } })
        fireEvent.change(screen.getByLabelText(/produtora/i), { target: { value: 'Netflix' } })
        fireEvent.change(screen.getByLabelText(/categoria/i), { target: { value: 'Ficção' } })
        fireEvent.change(screen.getByLabelText(/data em que assistiu/i), { target: { value: '2025-01-10' } })

        fireEvent.click(screen.getByRole('button', { name: /adicionar série/i }))

        expect(mockMutate).toHaveBeenCalledWith(
            expect.objectContaining({ title: 'Dark', seasons: 3 })
        )

        expect(mockNavigate).toHaveBeenCalledWith('/series')
    })

    it('chama mutate no modo edição e navega para /series', () => {
        vi.spyOn(Date, 'now').mockReturnValue(999999)
        mockRouteParams = { id: 1 }

        useQueryMock.mockReturnValue({
            data: {
                id: 1,
                title: 'Dark',
                seasons: 3,
                releaseDate: '2017-12-01',
                director: 'Baran bo Odar',
                producer: 'Netflix',
                category: 'Ficção',
                watchedDate: '2025-01-10',
            },
            isLoading: false,
        })

        render(
            <MemoryRouter>
                <SerieForm />
            </MemoryRouter>
        )

        fireEvent.change(screen.getByLabelText(/título/i), { target: { value: 'Dark Atualizada' } })
        fireEvent.change(screen.getByLabelText(/número de temporadas/i), { target: { value: '3' } })
        fireEvent.change(screen.getByLabelText(/data de lançamento da temporada/i), { target: { value: '2017-12-01' } })
        fireEvent.change(screen.getByLabelText(/diretor/i), { target: { value: 'Baran bo Odar' } })
        fireEvent.change(screen.getByLabelText(/produtora/i), { target: { value: 'Netflix' } })
        fireEvent.change(screen.getByLabelText(/categoria/i), { target: { value: 'Ficção' } })
        fireEvent.change(screen.getByLabelText(/data em que assistiu/i), { target: { value: '2025-01-10' } })
        fireEvent.click(screen.getByRole('button', { name: /salvar alterações/i }))

        expect(mockMutate).toHaveBeenCalledWith(
            expect.objectContaining({
                serie: expect.objectContaining({ title: 'Dark Atualizada' })
            })
        )
        expect(mockNavigate).toHaveBeenCalledWith('/series')
    })

    it('não salva quando temporadas é inválido', () => {

        render(
            <MemoryRouter>
                <SerieForm />
            </MemoryRouter>
        )

        fireEvent.change(screen.getByLabelText(/título/i), { target: { value: 'Dark' } })
        fireEvent.change(screen.getByLabelText(/número de temporadas/i), { target: { value: '0' } })
        fireEvent.change(screen.getByLabelText(/data de lançamento da temporada/i), { target: { value: '2017-12-01' } })
        fireEvent.change(screen.getByLabelText(/diretor/i), { target: { value: 'Baran bo Odar' } })
        fireEvent.change(screen.getByLabelText(/produtora/i), { target: { value: 'Netflix' } })
        fireEvent.change(screen.getByLabelText(/categoria/i), { target: { value: 'Ficção' } })
        fireEvent.change(screen.getByLabelText(/data em que assistiu/i), { target: { value: '2025-01-10' } })

        fireEvent.click(screen.getByRole('button', { name: /adicionar série/i }))

        expect(mockMutate).not.toHaveBeenCalled()
        expect(mockNavigate).not.toHaveBeenCalled()
    })

    it('deve preencher os campos corretamente no modo edição', () => {
        mockRouteParams = { id: 1 }

        useQueryMock.mockReturnValue({
            data: {
                id: 1, title: 'Breaking Bad', seasons: 5,
                releaseDate: '', director: '', producer: '',
                category: '', watchedDate: ''
            }, isLoading: false,
        })

        render(
            <MemoryRouter>
                <SerieForm />
            </MemoryRouter>
        );

        expect(screen.getByDisplayValue('Breaking Bad')).toBeInTheDocument();
        expect(screen.getByDisplayValue('5')).toBeInTheDocument();
    })


})