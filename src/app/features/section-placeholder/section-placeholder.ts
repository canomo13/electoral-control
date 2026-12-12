import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-section-placeholder',
  standalone: true,
  templateUrl: './section-placeholder.html',
  styleUrl: './section-placeholder.scss',
})
export class SectionPlaceholder {
  private readonly route = inject(ActivatedRoute);

  private readonly sectionTitles: Record<string, { title: string; description: string }> = {
    'procesos-electorales': { title: 'Procesos electorales', description: 'Convocatorias, estados y configuración del proceso electoral.' },
    'territorio': { title: 'Territorio', description: 'Municipios, distritos, colegios y mesas electorales.' },
    'colegios-mesas': { title: 'Colegios y mesas', description: 'Listado operativo de centros y mesas de votación.' },
    'constitucion': { title: 'Constitución', description: 'Registro y seguimiento del estado de constitución de las mesas.' },
    'participacion': { title: 'Participación', description: 'Avances de participación comunicados por mesa.' },
    'escrutinio': { title: 'Escrutinio y resultados', description: 'Introducción, validación y rectificación de resultados.' },
    'equipos': { title: 'Equipos electorales', description: 'Interventores, apoderados y asignaciones territoriales.' },
    'incidencias': { title: 'Incidencias', description: 'Incidencias abiertas, responsables y seguimiento.' },
    'estadisticas': { title: 'Estadísticas', description: 'Comparativas y analítica electoral.' },
    'documentacion': { title: 'Actas y documentos', description: 'Documentos electorales asociados a mesas e incidencias.' },
    'informes': { title: 'Informes', description: 'Generación y exportación de informes.' },
    'administracion': { title: 'Administración', description: 'Usuarios, permisos y configuración del sistema.' },
  };

  private readonly section = this.route.snapshot.paramMap.get('section') ?? '';
  readonly title = this.sectionTitles[this.section]?.title ?? 'Módulo electoral';
  readonly description = this.sectionTitles[this.section]?.description ?? 'Esta sección está preparada para continuar su implementación funcional.';
}
