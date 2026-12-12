// Modelo de resultado parcial de escrutinio.
// Los resultados de escrutinio son internos y PROVISIONALES hasta su validación.
// Nunca se presentan como resultados oficiales definitivos.

export type ResultStatus = 'demo' | 'pending-reception' | 'pending-validation' | 'provisional' | 'validated';

export interface ProvisionalResult {
  label: string;
  percentage: number;
  votes: number;
  color: string;
}

export interface EscrutinioSummary {
  countedTables: number;
  totalTables: number;
  percentage: number;
  validatedActas: number;
  totalVotes: number;
  status: ResultStatus;
  results: ProvisionalResult[];
}
