import { useState, useEffect, useCallback } from 'react';

// Custom hook that runs an API function and keeps track of
// the data, loading state and any error
export default function useApiData(apiFunction, param) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFunction(param);
      setData(result);
    } catch (err) {
      setError('Could not load data. Check your internet and try again.');
    } finally {
      setLoading(false);
    }
  }, [apiFunction, param]);

  // fetch when the screen opens or when the param changes
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // refetch lets screens add a "Try again" button or pull-to-refresh
  return { data, loading, error, refetch: fetchData };
}