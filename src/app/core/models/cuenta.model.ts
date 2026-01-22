export interface CuentaRequestDTO {
  idCuenta?: number | null;
  numeroCuenta: number;
  tipoCuenta: string;
  saldoInicial: number;
  estado: boolean;
  idPersonaCliente: number;
}

export interface CuentaResponseDTO {
  idCuenta: number;
  numeroCuenta: number;
  tipoCuenta: string;
  saldoInicial: number;
  estado: boolean;
  idPersonaCliente: number;
}
