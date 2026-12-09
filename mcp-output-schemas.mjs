import { z } from 'zod';
export const comparisonOutputs = { check_payment_policy: z.record(z.string(), z.json()) };
