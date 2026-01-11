import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Participante } from '../models/participante.model';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {
  private apiUrl = 'http://localhost:3000/api/registro';

  constructor(private http: HttpClient) { }

  registrarParticipante(participante: Participante): Observable<any> {
    const formData = new FormData();

    formData.append('nombres', participante.nombres);
    formData.append('apellidos', participante.apellidos);
    formData.append('tipoDocumento', participante.tipoDocumento);
    formData.append('numeroDocumento', participante.numeroDocumento);
    formData.append('correo', participante.correo);
    formData.append('celular', participante.celular);
    formData.append('numeroTickets', participante.numeroTickets?.toString() || '');
    formData.append('departamento', participante.departamento || '');
    formData.append('tipoSorteo', participante.tipoSorteo);

    if (participante.comprobante) {
      formData.append('comprobante', participante.comprobante);
    }

    return this.http.post(this.apiUrl, formData);
  }
}