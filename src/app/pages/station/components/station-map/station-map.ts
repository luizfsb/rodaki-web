import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { GoogleMap, MapAdvancedMarker } from '@angular/google-maps';
import { MatIconModule } from '@angular/material/icon';
import { Station, StationSelectedEvent } from '../../../../models/station';

@Component({
  imports: [GoogleMap, MapAdvancedMarker, MatIconModule],
  selector: 'app-station-map',
  styleUrl: './station-map.scss',
  templateUrl: './station-map.html',
})
export class StationMap implements OnChanges {
  @Output() stationSelectWithPin = new EventEmitter<StationSelectedEvent>();

  @Input() locationStationSelected: google.maps.LatLngLiteral | null = null;
  @Input() stationList: Station[] = [];
  @Input() stationSelect: Station | null = null;
  @Input() zoom = 13;

  public center: google.maps.LatLngLiteral = { lat: -19.9167, lng: -43.9345 };
  public options: google.maps.MapOptions = {
    mapId: 'DEMO_MAP_ID',
  };

  ngOnChanges(changes: SimpleChanges): void {
    const newLocation = changes['locationStationSelected']?.currentValue;
    if (newLocation != null) {
      this.center = newLocation;
    }
  }

  selectedPin(stationSelectedEvent: StationSelectedEvent): void {
    this.stationSelectWithPin.emit(stationSelectedEvent);
  }
}
