import Papa from 'papaparse';
import { z } from 'zod';

// Generic CSV parser with Zod validation
export function parseCSV<T>(
  file: File,
  schema: z.ZodSchema<T>
): Promise<{ data: T[]; errors: string[] }> {
  return new Promise((resolve) => {
    const errors: string[] = [];
    const validData: T[] = [];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        results.data.forEach((row, index) => {
          try {
            const validatedRow = schema.parse(row);
            validData.push(validatedRow);
          } catch (error) {
            if (error instanceof z.ZodError) {
              errors.push(`Row ${index + 1}: ${error.errors.map(e => e.message).join(', ')}`);
            }
          }
        });

        resolve({ data: validData, errors });
      },
      error: (error) => {
        errors.push(`Parse error: ${error.message}`);
        resolve({ data: [], errors });
      }
    });
  });
}

// Example usage schema
export const exampleRowSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.coerce.number().min(0, 'Age must be positive'),
  email: z.string().email('Invalid email format'),
});
