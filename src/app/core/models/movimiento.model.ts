export interface MovimientoRequestDTO {
  idMovimiento?: number | null;
  fecha: string;
  tipoMovimiento: string;
  valor: number;
  saldo: number;
  idCuenta: number;
}

export interface MovimientoResponseDTO {
  idMovimiento: number;
  fecha: string;
  tipoMovimiento: string;
  valor: number;
  saldo: number;
  idCuenta: number;
}
