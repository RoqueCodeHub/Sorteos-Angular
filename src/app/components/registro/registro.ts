import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RegistroService } from '../../services/registro';
import { Participante } from '../../models/participante.model';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro {
  registroForm: FormGroup;
  selectedFile: File | null = null;
  mensajeExito = false;
  readonly RUTA_IMAGENES = 'images/';

  departamentos = [
    'Amazonas', 'Áncash', 'Apurímac', 'Arequipa', 'Ayacucho', 'Cajamarca',
    'Callao', 'Cusco', 'Huancavelica', 'Huánuco', 'Ica', 'Junín', 'La Libertad',
    'Lambayeque', 'Lima', 'Loreto', 'Madre de Dios', 'Moquegua', 'Pasco', 'Piura',
    'Puno', 'San Martín', 'Tacna', 'Tumbes', 'Ucayali'
  ];
  readonly PAGOS_CONFIG = {
    yapeQr: `${this.RUTA_IMAGENES}QR1.jpg`,
    otrosQr: `${this.RUTA_IMAGENES}qrs.png`
  };

  constructor(
    private fb: FormBuilder,
    private registroService: RegistroService
  ) {
    this.registroForm = this.fb.group({
      nombres: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      tipoDocumento: ['DNI', [Validators.required]],
      numeroDocumento: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]],
      celular: ['', [Validators.required]],
      numeroTickets: [''],
      departamento: [''],
      tipoSorteo: ['sorteo1', [Validators.required]]
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    if (this.registroForm.valid && this.selectedFile) {
      const participante: Participante = {
        ...this.registroForm.value,
        comprobante: this.selectedFile
      };

      this.registroService.registrarParticipante(participante).subscribe({
        next: (response) => {
          this.mensajeExito = true;
          this.registroForm.reset({
            tipoDocumento: 'DNI',
            tipoSorteo: 'sorteo1'
          });
          this.selectedFile = null;

          setTimeout(() => {
            this.mensajeExito = false;
          }, 5000);
        },
        error: (error) => {
          console.error('Error al registrar:', error);
          alert('Error al registrar. Por favor, intenta nuevamente.');
        }
      });
    } else {
      alert('Por favor, completa todos los campos obligatorios (*)');
    }
  }
}