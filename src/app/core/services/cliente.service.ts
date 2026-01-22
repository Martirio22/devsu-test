import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClienteRequestDTO, ClienteResponseDTO } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly resourceUrl = `${environment.apiBaseUrl}/cliente`;

  listar(): Observable<ClienteResponseDTO[]> {
    return this.http.get<ClienteResponseDTO[]>(this.resourceUrl);
  }

  obtenerPorId(idPersona: number): Observable<ClienteResponseDTO> {
    return this.http.get<ClienteResponseDTO>(`${this.resourceUrl}/${idPersona}`);
  }

  crear(payload: ClienteRequestDTO): Observable<ClienteResponseDTO> {
    return this.http.post<ClienteResponseDTO>(this.resourceUrl, payload);
  }

  reemplazar(idPersona: number, payload: ClienteRequestDTO): Observable<ClienteResponseDTO> {
    return this.http.put<ClienteResponseDTO>(`${this.resourceUrl}/${idPersona}`, payload);
  }

  actualizar(idPersona: number, payload: ClienteRequestDTO): Observable<ClienteResponseDTO> {
    return this.http.patch<ClienteResponseDTO>(`${this.resourceUrl}/${idPersona}`, payload);
  }

  eliminar(idPersona: number): Observable<void> {
    return this.http.delete<void>(`${this.resourceUrl}/${idPersona}`);
  }
}
