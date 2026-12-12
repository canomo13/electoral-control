// Modelo de entrada de actividad reciente.
// DATOS DE DEMOSTRACIÓN: eventos simulados, trazabilidad operativa de ejemplo.

export interface ActivityItem {
  action: string;
  time: string; // HH:mm
  element: string;
}
