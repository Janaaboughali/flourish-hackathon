import { useState, useCallback } from 'react';
import { parseCSV } from '@/utils/csv-parser';
import { z } from 'zod';

interface UseCSVUploadOptions<T> {
  schema: z.ZodSchema<T>;
  onSuccess?: (data: T[]) => void;
  onError?: (errors: string[]) => void;
}

export function useCSVUpload<T>({ schema, onSuccess, onError }: UseCSVUploadOptions<T>) {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<T[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const uploadFile = useCallback(async (file: File) => {
    setIsLoading(true);
    setErrors([]);

    try {
      const result = await parseCSV(file, schema);
      
      setData(result.data);
      setErrors(result.errors);

      if (result.errors.length === 0) {
        onSuccess?.(result.data);
      } else {
        onError?.(result.errors);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setErrors([errorMessage]);
      onError?.([errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [schema, onSuccess, onError]);

  const reset = useCallback(() => {
    setData([]);
    setErrors([]);
  }, []);

  return {
    uploadFile,
    isLoading,
    data,
    errors,
    reset,
  };
}
