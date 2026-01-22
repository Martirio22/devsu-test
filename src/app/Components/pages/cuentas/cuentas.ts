import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CuentaService } from '../../../core/services/cuenta.service';
import { ClienteService } from '../../../core/services/cliente.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cuentas.html',
  styleUrls: ['./cuentas.css']
})
export class Cuentas implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(CuentaService);
  private clienteService = inject(ClienteService);

  data: any[] = [];
  filtrados: any[] = [];
  clientes: any[] = [];
  q = '';
  showForm = false;
  editId: number | null = null;

  form = this.fb.group({
    numeroCuenta: [],
    tipoCuenta: [''],
    saldoInicial: [0],
    estado: [true],
    idPersonaCliente: [],
  });

  ngOnInit() {
    this.cargar();
    this.clienteService.listar().subscribe(c => this.clientes = c);
  }

  cargar() {
    this.service.listar().subscribe(r => {
      this.data = r;
      this.filtrar();
    });
  }

  filtrar() {
    this.filtrados = this.data.filter(x =>
      String(x.numeroCuenta).includes(this.q)
    );
  }

  nuevo() { this.showForm = true; this.editId = null; }

  editar(c: any) {
    this.editId = c.idCuenta;
    this.form.patchValue(c);
    this.showForm = true;
  }

  guardar() {
    const req = this.editId
      ? this.service.reemplazar(this.editId, this.form.value as any)
      : this.service.crear(this.form.value as any);

    req.subscribe(() => { this.showForm = false; this.cargar(); });
  }

  eliminar(id: number) {
    if (!confirm('Eliminar cuenta?')) return;
    this.service.eliminar(id).subscribe(() => this.cargar());
  }
}
