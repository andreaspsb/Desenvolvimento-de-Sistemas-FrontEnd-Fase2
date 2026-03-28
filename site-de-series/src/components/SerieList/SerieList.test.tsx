import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SerieList from './index'
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'

const mockNavigate = vi.fn()
const mockMutate = vi.fn()
const useQueryMock = vi.fn()

const serieMock = [
    {
        id: 1,
        title: 'Dark',
        seasons: 3,
        releaseDate: '2017-12-01',
        director: 'Baran bo Odar',
        production: 'Netflix',
        category: 'Ficção',
        watchedAt: '2025-01-10',
    },
]

const baseQueryState = {
    data: [...serieMock],
    isLoading: false,
    isError: false
}

function renderSerieList() {
    return render(
        <MemoryRouter>
            <SerieList />
        </MemoryRouter>
    )
}

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual<object>('react-router-dom')
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    }
})

vi.mock('@tanstack/react-query', () => ({
    useQuery: () => useQueryMock(),
    useMutation: () => ({
        mutate: mockMutate,
    }),
    useQueryClient: () => ({
        invalidateQueries: vi.fn(),
    }),
}))

describe('SerieList', () => {
    beforeEach(() => {
        useQueryMock.mockReturnValue({
            ...baseQueryState,
        })
    })

    afterEach(() => {
        vi.restoreAllMocks()
        vi.clearAllMocks()
        vi.unstubAllGlobals()
    })

    it('dispara mutate ao confirmar exclusão', () => {
        vi.spyOn(window, 'confirm').mockReturnValue(true)

        renderSerieList()

        fireEvent.click(screen.getByRole('button', { name: /excluir/i }))

        expect(mockMutate).toHaveBeenCalledWith(1)
    })

    it('não dispara mutate ao cancelar exclusão', () => {
        vi.spyOn(window, 'confirm').mockReturnValue(false)

        renderSerieList()

        fireEvent.click(screen.getByRole('button', { name: /excluir/i }))

        expect(mockMutate).not.toHaveBeenCalled()
    })

    it('navega para edição ao clicar em editar', () => {
        renderSerieList()

        fireEvent.click(screen.getByRole('button', { name: /editar/i }))

        expect(mockNavigate).toHaveBeenCalledWith('/editar/1')
    })

    it('exibe mensagem de carregamento', () => {
        useQueryMock.mockReturnValue({
            ...baseQueryState,
            data: undefined,
            isLoading: true,
            isError: false,
        })

        renderSerieList()

        expect(screen.getByText(/carregando séries da api/i)).toBeInTheDocument()
    })

    it('exibe mensagem de erro', () => {
        useQueryMock.mockReturnValue({
            ...baseQueryState,
            data: undefined,
            isLoading: false,
            isError: true,
        })

        renderSerieList()

        expect(screen.getByText(/erro ao carregar séries/i)).toBeInTheDocument()
    })

    it('exibe mensagem quando não há séries', () => {
        useQueryMock.mockReturnValue({
            ...baseQueryState,
            data: [],
            isLoading: false,
            isError: false,
        })

        renderSerieList()

        expect(screen.getByText(/nenhuma série cadastrada ainda/i)).toBeInTheDocument()
    })
    it('navega para cadastro ao clicar em Cadastrar nova série', () => {
        renderSerieList()

        fireEvent.click(screen.getByRole('button', { name: /cadastrar nova série/i }))

        expect(mockNavigate).toHaveBeenCalledWith('/adicionar')
    })
})