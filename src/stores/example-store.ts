import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface ExampleState {
  count: number;
  isLoading: boolean;
  data: any[];
  increment: () => void;
  decrement: () => void;
  setLoading: (loading: boolean) => void;
  setData: (data: any[]) => void;
  reset: () => void;
}

export const useExampleStore = create<ExampleState>()(
  devtools(
    (set) => ({
      count: 0,
      isLoading: false,
      data: [],
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      setLoading: (loading) => set({ isLoading: loading }),
      setData: (data) => set({ data }),
      reset: () => set({ count: 0, isLoading: false, data: [] }),
    }),
    {
      name: 'example-store',
    }
  )
);
