// Modelo de estado de un colegio electoral.
// DATOS DE DEMOSTRACIÓN: valores simulados.

export type SchoolOperationalStatus = 'operativo' | 'incidencia' | 'escrutando';

export interface SchoolStatus {
  name: string;
  district: string;
  tables: string; // ej. "6 / 6"
  participation: string; // ej. "58,2%"
  scrutiny: string; // ej. "5 / 6"
  operationalStatus: SchoolOperationalStatus;
}
