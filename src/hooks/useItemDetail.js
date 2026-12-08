import { useState, useEffect, useCallback } from 'react';
import { fetchItemById } from '../lib/itemsApi';

export function useItemDetail(id) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadItem = useCallback(async () => {
    if (!id) {
      setLoading(false);
      setItem(null);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await fetchItemById(id);
      setItem(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '상세 정보를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  return { item, loading, error, refetch: loadItem };
}
