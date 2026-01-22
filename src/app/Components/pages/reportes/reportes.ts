import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reportes.html',
  styleUrls: ['./reportes.css']
})
export class Reportes {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  resultado: any;
  pdf: string | null = null;

  form = this.fb.group({
    desde: [''],
    hasta: [''],
    clienteId: [''],
  });

  consultar() {
    const p = this.form.value;
    let params = new HttpParams()
      .set('desde', p.desde!)
      .set('hasta', p.hasta!);

    if (p.clienteId) params = params.set('clienteId', p.clienteId);

    this.http.get<any>(`${environment.apiBaseUrl}/reportes`, { params })
      .subscribe(r => {
        this.resultado = r;
        this.pdf = r.pdfBase64;
      });
  }

  descargar() {
    const b = atob(this.pdf!);
    const arr = new Uint8Array(b.length).map((_, i) => b.charCodeAt(i));
    const blob = new Blob([arr], { type: 'application/pdf' });

    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'reporte.pdf';
    a.click();
  }
}
