import { useQuery } from '@tanstack/react-query';
import api from '../service/api';

export function usePersonagens(page = 1) {
  return useQuery({
    queryKey: ['characters', page],
    queryFn: async () => {
      const { data } = await api.get('/character', { params: { page } });
      return data;
    },
    keepPreviousData: true,
  });
}

export function useBusca(name) {
  return useQuery({
    queryKey: ['characters', name],
    queryFn: async () => {
      const { data } = await api.get('/character', { params: { name } });
      return data;
    },
    enabled: !!name,
  });
}
