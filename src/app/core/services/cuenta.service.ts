import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CuentaRequestDTO, CuentaResponseDTO } from '../models/cuenta.model';

@Injectable({ providedIn: 'root' })
export class CuentaService {
  private readonly http = inject(HttpClient);
  private readonly resourceUrl = `${environment.apiBaseUrl}/cuenta`;

  listar(): Observable<CuentaResponseDTO[]> {
    return this.http.get<CuentaResponseDTO[]>(this.resourceUrl);
  }

  obtenerPorId(idCuenta: number): Observable<CuentaResponseDTO> {
    return this.http.get<CuentaResponseDTO>(`${this.resourceUrl}/${idCuenta}`);
  }

  crear(payload: CuentaRequestDTO): Observable<CuentaResponseDTO> {
    return this.http.post<CuentaResponseDTO>(this.resourceUrl, payload);
  }

  reemplazar(idCuenta: number, payload: CuentaRequestDTO): Observable<CuentaResponseDTO> {
    return this.http.put<CuentaResponseDTO>(`${this.resourceUrl}/${idCuenta}`, payload);
  }

  actualizar(idCuenta: number, payload: CuentaRequestDTO): Observable<CuentaResponseDTO> {
    return this.http.patch<CuentaResponseDTO>(`${this.resourceUrl}/${idCuenta}`, payload);
  }

  eliminar(idCuenta: number): Observable<void> {
    return this.http.delete<void>(`${this.resourceUrl}/${idCuenta}`);
  }
}
