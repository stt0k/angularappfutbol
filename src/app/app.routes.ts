import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Equipo } from './components/equipo/equipo';
import { Equipodelay } from './components/equipodelay/equipodelay';

export const routes: Routes = [
    {path: "", component: Home},
    {path: "equipos/:id", component: Equipo},
    {path: "equiposdelay/:id", component: Equipodelay},
];
