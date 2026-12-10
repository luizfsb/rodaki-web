import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { StationMap } from '../components/station-map/station-map';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { StationService } from '../station-service';
import { Station, StationSelectedEvent } from '../../../models/station';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ErrorFeedback } from '../../../shared/error-feedback/error-feedback';

@Component({
  imports: [
    StationMap,
    MatProgressSpinnerModule,
    MatFormField,
    MatIconModule,
    MatPrefix,
    FormsModule,
    MatInputModule,
    MatCardModule,
    ReactiveFormsModule,
    ErrorFeedback,
  ],
  selector: 'app-stations',
  styleUrl: './stations.scss',
  templateUrl: './stations.html',
})
export class Stations implements OnInit {
  private stationService = inject(StationService);
  private destroyRef = inject(DestroyRef);

  public locationStationSelected: google.maps.LatLngLiteral | null = null;
  public stationSelect: Station | null = null;
  public loading = signal(false);
  public error = signal(false);
  public stationList: Station[] = [];
  public zoom = 13;

  searchControl = new FormControl(null);

  async ngOnInit(): Promise<void> {
    this.initializeSearch();
    await this.loadStations(null);
  }

  public initializeSearch() {
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe((term) => this.loadStations(term || null));
  }

  public async loadStations(searchString: string | null) {
    this.loading.set(true);
    this.error.set(false);
    try {
      this.stationList = await this.stationService.search(searchString);
    } catch (e) {
      this.error.set(true);
      console.log(e);
    } finally {
      this.loading.set(false);
    }
  }

  public selectedStation(stationSelectedEvent: StationSelectedEvent) {
    this.stationSelect = stationSelectedEvent?.station;
    this.locationStationSelected = {
      lat: this.stationSelect?.positionLat,
      lng: this.stationSelect?.positionLng,
    };
    this.zoom = 15;

    if (stationSelectedEvent?.scrollMove) {
      const cardElement = document.getElementById('station-card-' + this.stationSelect?.stationId);
      if (cardElement) {
        cardElement.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }
  }
}
