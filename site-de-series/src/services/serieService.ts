import { api } from "./api";
import type { Serie } from "../types";

export async function getSeries(): Promise<Serie[]> {
  const response = await api.get<Serie[]>("/series");
  return response.data;
}

export async function deleteSerie(id: number): Promise<void> {
  await api.delete(`/series/${id}`);
}

export async function getSerieById(id: number): Promise<Serie> {
  const response = await api.get<Serie>(`/series/${id}`);
  return response.data;
}

export async function addSerie(serie: Omit<Serie, 'id'>): Promise<Serie> {
  const response = await api.post<Serie>('/series', serie);
  return response.data;
}

export async function updateSerie(serie: Serie): Promise<Serie> {
  const response = await api.put<Serie>(`/series`, serie);
  return response.data;
}
