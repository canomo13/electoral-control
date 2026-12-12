// Modelo de proceso electoral.
// DATOS DE DEMOSTRACIÓN: este modelo se nutre actualmente de datos simulados.
// Al integrarse con el backend, los datos vendrán de GET /api/v1/elections/.

export interface Election {
  id: string;
  name: string;
  municipality: string;
  districts: number;
  date: string; // ISO date
  status: 'activa' | 'programada' | 'finalizada';
}

export interface Municipality {
  id: string;
  name: string;
  districts: number;
}

export interface ActiveProcess {
  election: Election;
  municipality: Municipality;
}
