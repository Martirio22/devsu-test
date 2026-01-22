import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MovimientoService } from '../../../core/services/movimiento.service';
import { CuentaService } from '../../../core/services/cuenta.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './movimientos.html',
  styleUrls: ['./movimientos.css']
})
export class Movimientos implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(MovimientoService);
  private cuentaService = inject(CuentaService);

  data: any[] = [];
  cuentas: any[] = [];
  showForm = false;

  error: string | null = null;

  form = this.fb.group({
    idCuenta: [null, Validators.required],
    tipoMovimiento: ['Deposito', Validators.required],
    valor: [0, [Validators.required]],
  });

  ngOnInit(): void {
    this.cargar();
    this.cuentaService.listar().subscribe({
      next: (c) => this.cuentas = c,
      error: (e) => this.error = this.parseError(e)
    });
  }

  cargar(): void {
    this.service.listar().subscribe({
      next: (r) => this.data = r,
      error: (e) => this.error = this.parseError(e)
    });
  }

  nuevo(): void {
    this.error = null;
    this.showForm = true;
    this.form.reset({ tipoMovimiento: 'Deposito', valor: 0, idCuenta: null });
  }

  guardar(): void {
    this.error = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Complete los campos requeridos';
      return;
    }

    const f = this.form.getRawValue();

    const payload = {
      idCuenta: f.idCuenta,
      tipoMovimiento: f.tipoMovimiento,
      valor: f.tipoMovimiento === 'Retiro'
        ? -Math.abs(Number(f.valor))
        : Math.abs(Number(f.valor)),
    };

    this.service.crear(payload as any).subscribe({
      next: () => {
        this.showForm = false;
        this.cargar();
      },
      error: (e) => {
        this.error = this.parseError(e);
      }
    });
  }

  private parseError(e: any): string {
    const err = e?.error ?? e;

    if (typeof err === 'string') return err;

    if (err?.message) return err.message;

    if (Array.isArray(err?.errors)) {
      return err.errors
        .map((x: any) => x.defaultMessage ?? x.message ?? String(x))
        .join(' | ');
    }

    return 'Error al procesar la transacción';
  }

  numeroCuenta(idCuenta: any): string {
    const c = this.cuentas.find(x => String(x.idCuenta) === String(idCuenta));
    return c ? String(c.numeroCuenta) : String(idCuenta);
  }
}
