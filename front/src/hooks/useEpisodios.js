import { useQuery } from '@tanstack/react-query';
import api from '../service/api';


function extrairIds(urls) {
  return urls.map((url) => url.split('/').pop());
}


export function useEpisodios(urls) {
  const ids = urls ? extrairIds(urls) : [];

  return useQuery({
    queryKey: ['episodios', ids],
    queryFn: async () => {
      if (ids.length === 1) {
        const { data } = await api.get(`/episode/${ids[0]}`);
        return [data];
      }
      const { data } = await api.get(`/episode/${ids.join(',')}`);
      return data;
    },
    enabled: ids.length > 0,
  });
}
