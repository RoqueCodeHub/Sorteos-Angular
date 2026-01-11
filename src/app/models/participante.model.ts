export interface Participante {
    nombres: string;
    apellidos: string;
    tipoDocumento: 'DNI' | 'Pasaporte' | 'Carnet de Extranjería';
    numeroDocumento: string;
    correo: string;
    celular: string;
    numeroTickets?: number;
    departamento?: string;
    tipoSorteo: 'sorteo1' | 'sorteo2';
    comprobante: File | null;
}