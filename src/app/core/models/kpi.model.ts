// Modelo de una tarjeta KPI (indicador clave) del dashboard.
// DATOS DE DEMOSTRACIÓN: valores simulados claramente identificados.

export type KpiStatus = 'normal' | 'success' | 'warning' | 'danger' | 'info';

export interface KpiCard {
  label: string;
  value: string;
  secondary?: string;
  status?: KpiStatus;
  iconName: string;
  iconColor?: string;
  href?: string;
}
