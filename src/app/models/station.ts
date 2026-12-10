export interface Station {
  stationId: number;
  stationName: string;
  stationDistrict: string;
  stationAddress: string;
  positionLat: number;
  positionLng: number;
  qtdBike: number;
  qtdScooter: number;
}

export interface StationSearchRequest {
  searchString: string;
}

export interface StationSelectedEvent {
  station: Station;
  scrollMove: boolean;
}
