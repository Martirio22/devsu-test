import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ClienteService } from '../../../core/services/cliente.service';

@Component({
  standalone: true,
  selector: 'app-clientes',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  styleUrls: ['./clientes.css'],
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {
  private service = inject(ClienteService);
  private fb = inject(FormBuilder);

  data: any[] = [];
  filtrados: any[] = [];
  q = '';

  showForm = false;
  editId: number | null = null;
  error: string | null = null;
  info: string | null = null;

  form = this.fb.group({
    nombre: ['', Validators.required],
    genero: ['', Validators.required],
    edad: [0],
    identificacion: ['', Validators.required],
    direccion: ['', Validators.required],
    telefono: ['', Validators.required],
    clienteId: ['', Validators.required],
    contrasena: ['', Validators.required],
    estado: [true],
  });

  ngOnInit() { this.cargar(); }

  cargar() {
    this.service.listar().subscribe(r => {
      this.data = r;
      this.filtrar();
    });
  }

  filtrar() {
    const t = this.q.toLowerCase();
    this.filtrados = this.data.filter(x =>
      x.nombre.toLowerCase().includes(t) ||
      x.identificacion.includes(t) ||
      x.clienteId.includes(t)
    );
  }

  nuevo() {
    this.editId = null;
    this.form.reset({ estado: true });
    this.showForm = true;
  }

  editar(c: any) {
    this.editId = c.idPersona;
    this.form.patchValue(c);
    this.showForm = true;
  }

  guardar(): void {
    this.error = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Complete los campos requeridos';
      return;
    }

    const payload = this.form.getRawValue() as any;

    const req$ = this.editId
      ? this.service.reemplazar(this.editId, payload)
      : this.service.crear(payload);

    req$.subscribe({
      next: () => {
        this.showForm = false;
        this.cargar();
      },
      error: (e) => {
        this.error = typeof e?.error === 'string' ? e.error : (e?.error?.message ?? 'Error');
      }
    });
  }


  eliminar(id: number) {
    if (!confirm('Eliminar cliente?')) return;
    this.service.eliminar(id).subscribe(() => this.cargar());
  }

  cancelar() { this.showForm = false; }
}
