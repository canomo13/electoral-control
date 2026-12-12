import { Component, inject, AfterViewInit, OnDestroy } from '@angular/core';
import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import * as L from 'leaflet';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';

interface SchoolMarker {
  id: string;
  name: string;
  district: string;
  lat: number;
  lng: number;
  status: 'operativo' | 'incidencia' | 'escrutando';
  tables: string;
}

const STATUS_COLOR: Record<string, string> = {
  operativo: '#12883E',
  incidencia: '#DC2626',
  escrutando: '#D97706',
};

@Component({
  selector: 'app-school-map',
  standalone: true,
  imports: [NgIf],
  styleUrl: './school-map.scss',
  templateUrl: './school-map.html',
})
export class SchoolMapComponent implements AfterViewInit, OnDestroy {
  readonly dashboardData = inject(DashboardDataService);
  private readonly http = inject(HttpClient);
  markers: SchoolMarker[] = this.dashboardData.getSchoolMapMarkers();

  private map: L.Map | null = null;
  private layer: L.LayerGroup | null = null;

  ngAfterViewInit(): void {
    this.initMap();
    this.http.get<Array<{
      id: number;
      name: string;
      district: number;
      latitude: number | null;
      longitude: number | null;
      stations: Array<{ status: string }>;
    }>>('/api/v1/schools/').subscribe({
      next: (schools) => {
        const realMarkers = schools
          .filter((school) => school.latitude != null && school.longitude != null)
          .map((school) => ({
            id: String(school.id),
            name: school.name,
            district: 'Puerto Real',
            lat: Number(school.latitude),
            lng: Number(school.longitude),
            status: 'operativo' as const,
            tables: `${school.stations.length}`,
          }));

        if (realMarkers.length > 0) {
          this.markers = realMarkers;
          this.updateMarkers();
        }
      },
    });
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }

  private initMap(): void {
    if (this.map) return;

    const center: L.LatLngExpression = [36.528, -6.196];
    this.map = L.map('ec-map', {
      center,
      zoom: 13,
      zoomControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(this.map);

    this.layer = L.layerGroup().addTo(this.map);

    for (const m of this.markers) {
      const circle = L.circleMarker([m.lat, m.lng], {
        radius: 7,
        color: '#FFFFFF',
        weight: 2,
        fillColor: STATUS_COLOR[m.status],
        fillOpacity: 1,
      }).addTo(this.layer!);

      circle.bindPopup(
        `<strong>${m.name}</strong><br>${m.district}<br>Mesas: ${m.tables}<br>Estado: ${this.dashboardData.labelForSchoolStatus(m.status)}`,
        { className: 'ec-popup' }
      );
    }

    this.map.invalidateSize();
  }

  private updateMarkers(): void {
    if (!this.map || !this.layer) return;
    this.layer.clearLayers();

    for (const m of this.markers) {
      const circle = L.circleMarker([m.lat, m.lng], {
        radius: 7,
        color: '#FFFFFF',
        weight: 2,
        fillColor: STATUS_COLOR[m.status],
        fillOpacity: 1,
      }).addTo(this.layer);

      circle.bindPopup(
        `<strong>${m.name}</strong><br>${m.district}<br>Mesas: ${m.tables}<br>Estado: ${this.dashboardData.labelForSchoolStatus(m.status)}`,
        { className: 'ec-popup' }
      );
    }

    const bounds = L.latLngBounds(this.markers.map((marker) => [marker.lat, marker.lng]));
    if (bounds.isValid()) this.map.fitBounds(bounds, { padding: [24, 24], maxZoom: 14 });
  }
}
