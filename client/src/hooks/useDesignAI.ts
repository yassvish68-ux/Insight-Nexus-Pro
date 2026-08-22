import { useState, useCallback } from 'react';

interface AIState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useDesignAI<T>(mockDelay = 2500) {
  const [state, setState] = useState<AIState<T>>({ data: null, loading: false, error: null });

  const generate = useCallback(async (mockData: T) => {
    setState({ data: null, loading: true, error: null });
    await new Promise(res => setTimeout(res, mockDelay));
    setState({ data: mockData, loading: false, error: null });
    return mockData;
  }, [mockDelay]);

  const reset = useCallback(() => setState({ data: null, loading: false, error: null }), []);

  return { ...state, generate, reset };
}
