import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Station } from '../../models/station';
import { environment } from '../../../environments/environment';

@Service()
export class StationService {
  private http: HttpClient = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/station/`;

  public async search(searchString: any): Promise<Station[]> {
    return await firstValueFrom(
      this.http.post<Station[]>(`${this.api}search`, { searchString }),
    );
  }
}
