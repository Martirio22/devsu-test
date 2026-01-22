import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MovimientoRequestDTO, MovimientoResponseDTO } from '../models/movimiento.model';

@Injectable({ providedIn: 'root' })
export class MovimientoService {
  private readonly http = inject(HttpClient);
  private readonly resourceUrl = `${environment.apiBaseUrl}/movimiento`;

  listar(): Observable<MovimientoResponseDTO[]> {
    return this.http.get<MovimientoResponseDTO[]>(this.resourceUrl);
  }

  obtenerPorId(idMovimiento: number): Observable<MovimientoResponseDTO> {
    return this.http.get<MovimientoResponseDTO>(`${this.resourceUrl}/${idMovimiento}`);
  }

  crear(payload: MovimientoRequestDTO): Observable<MovimientoResponseDTO> {
    return this.http.post<MovimientoResponseDTO>(this.resourceUrl, payload);
  }

  reemplazar(idMovimiento: number, payload: MovimientoRequestDTO): Observable<MovimientoResponseDTO> {
    return this.http.put<MovimientoResponseDTO>(`${this.resourceUrl}/${idMovimiento}`, payload);
  }

  actualizar(idMovimiento: number, payload: MovimientoRequestDTO): Observable<MovimientoResponseDTO> {
    return this.http.patch<MovimientoResponseDTO>(`${this.resourceUrl}/${idMovimiento}`, payload);
  }

  eliminar(idMovimiento: number): Observable<void> {
    return this.http.delete<void>(`${this.resourceUrl}/${idMovimiento}`);
  }
}
