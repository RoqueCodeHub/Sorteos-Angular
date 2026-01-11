import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Sorteos } from './components/sorteos/sorteos';
import { Registro } from './components/registro/registro';
import { Ganadores } from './components/ganadores/ganadores';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
    { path: '', component: Inicio },
    { path: 'inicio', component: Inicio },
    { path: 'sorteos', component: Sorteos },
    { path: 'registro', component: Registro },
    { path: 'ganadores', component: Ganadores },
    { path: 'contacto', component: Contacto },
    { path: '**', redirectTo: '' }
];