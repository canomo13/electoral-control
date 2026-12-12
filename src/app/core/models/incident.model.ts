// Modelo de incidencia operativa.
// DATOS DE DEMOSTRACIÓN: registros simulados, no son incidencias reales.

export type IncidentPriority = 'critica' | 'alta' | 'media' | 'baja';
export type IncidentStatus = 'abierta' | 'en-proceso' | 'cerrada';

export interface Incident {
  id: string;
  code: string;
  type: string;
  school: string;
  mesa?: string;
  priority: IncidentPriority;
  status: IncidentStatus;
  timeAgo: string; // ej. "Hace 8 min"
  responsible: string;
}
