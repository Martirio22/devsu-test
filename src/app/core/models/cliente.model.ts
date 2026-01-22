export interface ClienteRequestDTO {
  idPersona?: number | null;
  nombre: string;
  genero: string;
  edad: number;
  identificacion: string;
  direccion: string;
  telefono: string;
  clienteId: string;
  contrasena: string;
  estado: boolean;
}

export interface ClienteResponseDTO {
  idPersona: number;
  nombre: string;
  genero: string;
  edad: number;
  identificacion: string;
  direccion: string;
  telefono: string;
  clienteId: string;
  contrasena: string;
  estado: boolean;
}
