import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { RegistroService } from '../../services/registro';
import { Participante } from '../../models/participante.model';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro implements OnInit {

  registroForm!: FormGroup;
  selectedFile: File | null = null;
  mensajeExito = false;

  // =============================
  // IMÁGENES / PAGOS
  // =============================
  readonly RUTA_IMAGENES = 'images/';
  readonly PAGOS_CONFIG = {
    yapeQr: `${this.RUTA_IMAGENES}QR1.jpg`,
    otrosQr: `${this.RUTA_IMAGENES}qrs.png`
  };

  // =============================
  // UBIGEO (mock – luego BD)
  // =============================
  departamentos: string[] = [
    'Amazonas', 'Áncash', 'Apurímac', 'Arequipa', 'Ayacucho', 'Cajamarca',
    'Callao', 'Cusco', 'Huancavelica', 'Huánuco', 'Ica', 'Junín',
    'La Libertad', 'Lambayeque', 'Lima', 'Loreto', 'Madre de Dios',
    'Moquegua', 'Pasco', 'Piura', 'Puno', 'San Martín', 'Tacna',
    'Tumbes', 'Ucayali'
  ];

  provincias: string[] = [];
  distritos: string[] = [];

  ubigeo: any = {
    Lima: {
      Lima: ['Miraflores', 'Surco', 'San Isidro'],
      Huaral: ['Chancay', 'Aucallama']
    },
    Arequipa: {
      Arequipa: ['Cercado', 'Yanahuara']
    }
  };

  // =============================
  // SORTEOS
  // =============================
  sorteos = [
    { id: 1, nombre: 'Sorteo Regular', precio: 10 },
    { id: 2, nombre: 'Sorteo Especial', precio: 20 }
  ];

  total = 0;

  constructor(
    private fb: FormBuilder,
    private registroService: RegistroService
  ) { }

  // =============================
  // INIT
  // =============================
  ngOnInit(): void {
    this.buildForm();
    this.listenChanges();
  }

  // =============================
  // FORM
  // =============================
  buildForm() {
    this.registroForm = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      tipoDocumento: ['DNI', Validators.required],
      numeroDocumento: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      celular: ['', Validators.required],

      departamento: ['', Validators.required],
      provincia: ['', Validators.required],
      distrito: ['', Validators.required],

      sorteoId: ['', Validators.required],
      cantidadTickets: [1, [Validators.required, Validators.min(1)]],
      numeroComprobante: ['', Validators.required]
    });
  }

  // =============================
  // CAMBIOS DINÁMICOS
  // =============================
  listenChanges() {

    this.registroForm.get('departamento')?.valueChanges.subscribe(dep => {
      this.provincias = dep ? Object.keys(this.ubigeo[dep] || {}) : [];
      this.distritos = [];
      this.registroForm.patchValue({ provincia: '', distrito: '' });
    });

    this.registroForm.get('provincia')?.valueChanges.subscribe(prov => {
      const dep = this.registroForm.get('departamento')?.value;
      this.distritos = dep && prov ? this.ubigeo[dep][prov] || [] : [];
      this.registroForm.patchValue({ distrito: '' });
    });

    this.registroForm.valueChanges.subscribe(() => {
      this.calcularTotal();
    });
  }

  // =============================
  // TOTAL
  // =============================
  calcularTotal() {
    const sorteoId = this.registroForm.get('sorteoId')?.value;
    const cantidad = this.registroForm.get('cantidadTickets')?.value || 1;

    const sorteo = this.sorteos.find(s => s.id == sorteoId);
    this.total = sorteo ? sorteo.precio * cantidad : 0;
  }

  // =============================
  // ARCHIVO
  // =============================
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // =============================
  // SUBMIT
  // =============================
  onSubmit() {
    if (this.registroForm.invalid || !this.selectedFile) {
      alert('Completa todos los campos y adjunta el comprobante');
      return;
    }

    const participante: Participante = {
      ...this.registroForm.value,
      total: this.total,
      comprobante: this.selectedFile
    };

    this.registroService.registrarParticipante(participante).subscribe({
      next: () => {
        this.mensajeExito = true;
        this.registroForm.reset({
          tipoDocumento: 'DNI',
          cantidadTickets: 1
        });
        this.total = 0;
        this.selectedFile = null;

        setTimeout(() => this.mensajeExito = false, 5000);
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Error al registrar participación');
      }
    });
  }
}
