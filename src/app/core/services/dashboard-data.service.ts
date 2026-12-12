import { Injectable } from '@angular/core';
import {
  ActiveProcess,
  Election,
  Municipality,
} from '../models/election.model';
import { Incident, IncidentPriority, IncidentStatus } from '../models/incident.model';
import { ActivityItem } from '../models/activity-item.model';
import { KpiCard, KpiStatus } from '../models/kpi.model';
import { EscrutinioSummary } from '../models/result.model';
import { SchoolStatus, SchoolOperationalStatus } from '../models/school-status.model';

/**
 * Servicio de datos del dashboard.
 *
 * ⚠️ DATOS DE DEMOSTRACIÓN ⚠️
 * Toda la información devuelta por este servicio es simulada y está
 * claramente identificada como tal. No son datos electorales reales ni
 * resultados oficiales.
 *
 * En una fase posterior este servicio se sustituirá por peticiones HTTP
 * al backend bajo /api/v1/. No se inventan endpoints aquí.
 */
@Injectable({ providedIn: 'root' })
export class DashboardDataService {
  private readonly DEMO_LABEL = 'datos de demostración';

  /** Proceso electoral activo (demo). */
  getActiveProcess(): ActiveProcess {
    const election: Election = {
      id: 'elec-gen-29n-2026',
      name: 'Elecciones Generales 29-N 2026',
      municipality: 'Puerto Real',
      districts: 1,
      date: '2026-11-29',
      status: 'activa',
    };
    const municipality: Municipality = {
      id: 'mun-puerto-real',
      name: 'Puerto Real',
      districts: 1,
    };
    return { election, municipality };
  }

  /** Tarjetas KPI del dashboard (demo). */
  getKpiCards(): KpiCard[] {
    return [
      {
        label: 'Colegios electorales',
        value: '11',
        secondary: 'Datos reales publicados en BOP 196/2026',
        status: 'normal',
        iconName: 'building-2',
      },
      {
        label: 'Mesas totales',
        value: '56',
        secondary: 'Relación pública de locales electorales',
        status: 'normal',
        iconName: 'grid',
      },
      {
        label: 'Mesas constituidas',
        value: '56 / 56',
        secondary: '11 locales reales · 56 mesas publicadas',
        status: 'success',
        iconName: 'clipboard-check',
      },
      {
        label: 'Participación 1er avance',
        value: '34,8%',
        secondary: '+2,1 pp frente a 2022 (14:00 h)',
        status: 'info',
        iconName: 'clock',
      },
      {
        label: 'Participación 2º avance',
        value: '56,4%',
        secondary: '+3,4 pp frente a 2022 (18:00 h)',
        status: 'success',
        iconName: 'chart-no-axes-column-increasing',
      },
      {
        label: 'Mesas escrutadas',
        value: '89 / 148',
        secondary: '60,1% del recuento provisional',
        status: 'info',
        iconName: 'vote',
      },
      {
        label: 'Resultados validados',
        value: '74',
        secondary: '15 actas en revisión de calidad',
        status: 'normal',
        iconName: 'shield-check',
      },
      {
        label: 'Incidencias abiertas',
        value: '6',
        secondary: '2 críticas requieren atención',
        status: 'danger',
        iconName: 'alert-triangle',
      },
    ];
  }

  /** Serie de evolución de participación (demo). */
  getParticipationSeries() {
    return {
      title: 'Evolución de la participación',
      subtitle:
        'Comparativa de avances reportados frente al histórico municipal 2022',
      labels: ['09:00', '11:30', '14:00 (1º)', '18:00 (2º)', '20:00'],
      current: [12, 28, 44, 52, 56], // jornada 2026 (%)
      historical: [10, 22, 35, 46, 62], // histórico 2022 (%)
      note: 'Datos de demostración — no son cifras oficiales',
    };
  }

  /** Resumen de escrutinio provisional (demo). */
  getEscrutinio(): EscrutinioSummary {
    return {
      countedTables: 89,
      totalTables: 148,
      percentage: 60.1,
      validatedActas: 74,
      totalVotes: 56874,
      status: 'provisional',
      results: [
        { label: 'Candidatura A', percentage: 38.4, votes: 21840, color: '#2563EB' },
        { label: 'Candidatura B', percentage: 29.1, votes: 16550, color: '#14B8A6' },
        { label: 'Candidatura C', percentage: 16.8, votes: 9555, color: '#3B82F6' },
        { label: 'Candidatura D', percentage: 11.2, votes: 6370, color: '#38BDF8' },
        { label: 'Otras / En blanco / Nulos', percentage: 4.5, votes: 2559, color: '#64748B' },
      ],
    };
  }

  /** Marcadores reales de los locales electorales publicados en Puerto Real. */
  getSchoolMapMarkers() {
    return [
      { id: 'PR-RIO', name: 'Centro Cívico Río San Pedro', district: 'Puerto Real', lat: 36.5238924, lng: -6.2237838, status: 'operativo' as SchoolOperationalStatus, tables: '6' },
      { id: 'PR-JARANA', name: 'Centro Cívico Barrio Jarana', district: 'Puerto Real', lat: 36.5044375, lng: -6.1413174, status: 'operativo' as SchoolOperationalStatus, tables: '4' },
      { id: 'PR-RB', name: 'Centro Cultural Rosa Butler y Mendieta', district: 'Puerto Real', lat: 36.5262769, lng: -6.1928585, status: 'operativo' as SchoolOperationalStatus, tables: '6' },
      { id: 'PR-SS512', name: 'Centro de Servicios Sociales 512', district: 'Puerto Real', lat: 36.5312375, lng: -6.1967388, status: 'operativo' as SchoolOperationalStatus, tables: '3' },
      { id: 'PR-RLEOZ', name: 'Colegio Público Rafael Leoz', district: 'Puerto Real', lat: 36.5250475, lng: -6.1773572, status: 'operativo' as SchoolOperationalStatus, tables: '6' },
      { id: 'PR-REGGIO', name: 'Colegio Público Reggio', district: 'Puerto Real', lat: 36.5314303, lng: -6.1884159, status: 'operativo' as SchoolOperationalStatus, tables: '5' },
      { id: 'PR-REYES', name: 'Colegio Público Reyes Católicos - Gimnasio', district: 'Puerto Real', lat: 36.5324044, lng: -6.1794754, status: 'operativo' as SchoolOperationalStatus, tables: '8' },
      { id: 'PR-FALLA', name: 'IES Manuel de Falla', district: 'Puerto Real', lat: 36.5327738, lng: -6.1991446, status: 'operativo' as SchoolOperationalStatus, tables: '4' },
      { id: 'PR-MURO', name: 'IES Profesor Antonio Muro', district: 'Puerto Real', lat: 36.5246306, lng: -6.1754718, status: 'operativo' as SchoolOperationalStatus, tables: '6' },
      { id: 'PR-CARMEN', name: 'IES Virgen del Carmen', district: 'Puerto Real', lat: 36.5331798, lng: -6.1895900, status: 'operativo' as SchoolOperationalStatus, tables: '4' },
      { id: 'PR-JARCIA', name: 'IES La Jarcia', district: 'Puerto Real', lat: 36.5277629, lng: -6.1960957, status: 'operativo' as SchoolOperationalStatus, tables: '4' },
    ];
  }

  /** Incidencias críticas del dashboard (demo). */
  getIncidents(): Incident[] {
    return [
      {
        id: 'inc-042',
        code: 'INC-042',
        type: 'Descuadre entre votantes y papeletas en urna',
        school: 'IES Antonio Machado',
        mesa: '02-007-A',
        priority: 'critica',
        status: 'abierta',
        timeAgo: 'Hace 8 min',
        responsible: 'Elena Ruiz',
      },
      {
        id: 'inc-041',
        code: 'INC-041',
        type: 'Acta ilegible pendiente de nueva captura',
        school: 'CEIP Pablo Neruda',
        mesa: '05-011-B',
        priority: 'critica',
        status: 'abierta',
        timeAgo: 'Hace 22 min',
        responsible: 'Javier Soler',
      },
    ];
  }

  /** Actividad reciente del dashboard (demo). */
  getActivity(): ActivityItem[] {
    return [
      { action: 'Acta validada en CEIP Cervantes', time: '20:11', element: '01-004-B' },
      { action: 'Escrutinio enviado en Centro Cívico Sur', time: '20:06', element: '04-002-A' },
    ];
  }

  /** Estado de colegios electorales (demo). */
  getSchoolStatuses(): SchoolStatus[] {
    return [
      {
        name: 'CEIP Miguel de Cervantes',
        district: 'Distrito I · Centro',
        tables: '6 / 6',
        participation: '58,2%',
        scrutiny: '5 / 6',
        operationalStatus: 'operativo',
      },
      {
        name: 'IES Antonio Machado',
        district: 'Distrito II · Reyes',
        tables: '8 / 8',
        participation: '54,9%',
        scrutiny: '4 / 8',
        operationalStatus: 'incidencia',
      },
      {
        name: 'Centro Cívico Ensanche',
        district: 'Distrito IV · Ensanche',
        tables: '5 / 5',
        participation: '61,4%',
        scrutiny: '3 / 5',
        operationalStatus: 'escrutando',
      },
    ];
  }

  /** Indica que los datos actuales son de demostración. */
  isDemoData(): boolean {
    return true;
  }

  getDemoLabel(): string {
    return this.DEMO_LABEL;
  }

  /** Mapeo de prioridad de incidencia a badge y etiqueta. */
  badgeForPriority(priority: IncidentPriority): {
    variant: string;
    label: string;
  } {
    const map: Record<IncidentPriority, { variant: string; label: string }> = {
      critica: { variant: 'danger', label: 'Crítica' },
      alta: { variant: 'danger', label: 'Alta' },
      media: { variant: 'warning', label: 'Media' },
      baja: { variant: 'info', label: 'Baja' },
    };
    return map[priority];
  }

  statusForPriority(priority: IncidentPriority): KpiStatus {
    return {
      critica: 'danger' as KpiStatus,
      alta: 'danger' as KpiStatus,
      media: 'warning' as KpiStatus,
      baja: 'info' as KpiStatus,
    }[priority];
  }

  labelForStatus(status: IncidentStatus): string {
    return {
      abierta: 'Abierta',
      'en-proceso': 'En proceso',
      cerrada: 'Cerrada',
    }[status];
  }

  labelForSchoolStatus(status: SchoolOperationalStatus): string {
    return {
      operativo: 'Operativo',
      incidencia: 'Incidencia',
      escrutando: 'Escrutando',
    }[status];
  }
}
