import useSWR from 'swr';
import { API_BASE, fetcher } from '../utils/api';

export const useSelections = (sessionId: string) => {
  const { data, mutate } = useSWR(
    sessionId ? `${API_BASE}/api/sessions/${sessionId}/selections` : null,
    fetcher,
  );
  return {
    selections: new Set((data?.selections || []).map((sel: { photoId: string }) => sel.photoId)),
    refresh: mutate,
  };
};
